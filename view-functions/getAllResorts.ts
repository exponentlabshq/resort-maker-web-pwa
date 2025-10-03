import { Aptos, AptosConfig, Network } from "@aptos-labs/ts-sdk";
import { MODULE_ADDRESS, NETWORK } from "@/constants";
import { getResortInfo, ResortInfo } from "./getResortInfo";

export type { ResortInfo };

const aptos = new Aptos(new AptosConfig({ network: NETWORK as Network }));

export const getAllResorts = async (): Promise<ResortInfo[]> => {
  try {
    // Get all resort IDs
    const response = await aptos.view({
      payload: {
        function: `${MODULE_ADDRESS}::resort_registry::get_all_resort_ids`,
        functionArguments: [],
      },
    });

    const resortIds = response[0] as number[];

    // Fetch detailed info for each resort
    const resortPromises = resortIds.map((id) => getResortInfo(id));
    const resorts = await Promise.all(resortPromises);

    // Filter out null values
    return resorts.filter((resort): resort is ResortInfo => resort !== null);
  } catch (error) {
    console.error("Error fetching all resorts:", error);
    return [];
  }
};
