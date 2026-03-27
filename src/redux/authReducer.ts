
export type AuthState = {
    isAuthenticated: boolean;
    userName: string;
    accessToken: string;
    refreshToken: string;
}

const initialState: AuthState = {
    isAuthenticated: false,
    userName: "",
    accessToken: "",
    refreshToken: ""
}

type AuthAction = {
    type: string;
    payload?: AuthState

}

//login {type: "login", payload: {isAuthenticated: true,...}}
//logout {type: "logout"}
export const authReducer = (state= initialState, action: AuthAction) => {

    if(action.type == "login" && action.payload){
        return action.payload;
    }

    if(action.type == "logout") {
        return initialState;
    }

    return state;
}