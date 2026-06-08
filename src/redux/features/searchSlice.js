import { createSlice } from "@reduxjs/toolkit";

const searchSlice= createSlice({
    name:"search",
    initialState:{
        query:'',
        results:[],
        loading:false,
        error:null,
        activeTab:'photos'
    },
    reducers:{
        setQuery(state,action){
            state.query=action.payload
        },
        setResults(state,action){
             state.results=action.payload
             state.loading=false
        },
        setLoading(state){
             state.loading=true
             state.error=null
        },
        setError(state,action){
             state.error=action.payload
             state.loading=false
        },
        setActiveTabs(state,action){
             state.activeTab=action.payload
        },
        clearResults(state){
            state.results=[]
        }
    }
})

export const {setQuery,setActiveTabs,setError,setLoading,setResults,clearResults}=searchSlice.actions
export default searchSlice.reducer;