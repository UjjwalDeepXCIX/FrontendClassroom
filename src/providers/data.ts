import { BaseRecord, DataProvider, GetListParams } from "@refinedev/core";
import { SUBJECTS } from "@/constants/mockdata";
export const dataProvider: DataProvider={
  getList: async <TData extends BaseRecord = BaseRecord>({resource}: GetListParams): Promise<GetListResponse<TData>> => {
    if(resource != 'subjects'){return {data: [] as TData[], total:0}};
    return{
      data: SUBJECTS as unknown as TData[],
      total:SUBJECTS.length,
    }  },
    getOne: async()=> {throw new Error("This Function Isnt present in Mock")},
    create: async()=> {throw new Error("This Function Isnt present in Mock")},
    update: async()=> {throw new Error("This Function Isnt present in Mock")},
    deleteOne: async()=> {throw new Error("This Function Isnt present in Mock")},

    getApiUrl:()=> '',
}