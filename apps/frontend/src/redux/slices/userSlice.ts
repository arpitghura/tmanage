import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface UserData {
  email?: string;
  first_name?: string;
  last_name?: string;
  role?: string;
  userId?: string;
  selectedWorkspaceId?: string;
  selectedWorkspaceType?: "personal" | "organization";
}

const initialState: UserData = {
    email: "",
    first_name: "",
    last_name: "",
    role: "user",
    userId: "", 
    selectedWorkspaceId: "",
    selectedWorkspaceType: "personal",
}   

export const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        updateUserDetails: (state, action:PayloadAction<UserData>) => {
            state.email = action.payload.email;
            state.first_name = action.payload.first_name;
            state.last_name = action.payload.last_name;
            state.role = action.payload.role;
            state.userId = action.payload.userId;
        },
        selectWorkspace: (state, action: PayloadAction<{ id: string; type: "personal" | "organization" }>) => {
            state.selectedWorkspaceId = action.payload.id;
            state.selectedWorkspaceType = action.payload.type;
        },
        resetUserDetails: (state) => {
            state.email = "";
            state.first_name = "";
            state.last_name = "";
            state.role = "";
            state.userId = "";
            state.selectedWorkspaceId = "";
            state.selectedWorkspaceType = "personal";
        }
    }
})

export const {updateUserDetails, selectWorkspace, resetUserDetails} = userSlice.actions;
export default userSlice.reducer;
