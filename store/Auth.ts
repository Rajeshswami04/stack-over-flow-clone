import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { persist } from "zustand/middleware";

import {AppwriteException,ID,Models } from "appwrite"

import {account} from "@/models/client/config";


export interface UserPrefs{
    reputation:number
}

export interface IAuthStore{
    session:Models.Session|null;
    jwt:string|null;
    user:Models.User<UserPrefs>|null;
    hydrated:boolean;

    setHydrated():void;
    verifySession():Promise<void>;
    login(email:string,password:string):Promise<{
        success:boolean; 
        error?:AppwriteException|null}>
    createAccount(name:string , email:string,password:string):Promise<{
        success:boolean; 
        error?:AppwriteException|null}>
    logout():Promise<void>
}
// promise<return object weather it is number or response object whatever>
//interfaces because of ts
//persist stores the data in local storage whenever refressh is  made data is restored
// the key that is used" auth"
// immer handles data immutably 
export const useAuthStore=create<IAuthStore>()(
    persist(
        immer((set)=>({
            session:null,
            jwt:null,
            user:null,
            hydrated:false,
            setHydrated(){
                set({hydrated:true})
            },
            
        
        async verifySession(){
            try {
                const session=await account.getSession("current");
                const [user,{jwt}]=await Promise.all([
                    account.get<UserPrefs>(),account.createJWT()
                ])
                set({session,user,jwt})
            } catch (error) {
               console.log("error in verifysession in auth.ts") 
            }
        },
        async login(email:string,password:string ){
            try {
                const currentSession = await account.getSession("current").catch(() => null);
                if (currentSession) {
                    const [user,{jwt}]=await Promise.all([
                        account.get<UserPrefs>(),account.createJWT()
                    ])
                    set({session:currentSession,user,jwt})
                    return { success: true };
                }

                const session=await account.createEmailPasswordSession(email,password)
                const [user,{jwt}]=await Promise.all([
                    account.get<UserPrefs>(),account.createJWT()

                ])
                if(!user?.prefs?.reputation)await account.updatePrefs<UserPrefs>({reputation:0});
                set({session,user,jwt})
                return {success:true}
                } catch (error) {
                console.log("error in login in auth.ts")
                return {success:false , error:error instanceof AppwriteException?error:null}
            }
        },
        async createAccount(name:string ,email:string,password:string){
            try {
                await account.create(ID.unique(),email,password,name);
                return {success:true}
            } catch (error) {
                console.log("error")
                return {success:false , error:error instanceof AppwriteException?error:null}
            }
        },
        async logout(){
            try {
                await account.deleteSessions()
                set({session:null,jwt:null,user:null})
            } catch (error) {
                console.log("error in logout")
            }
        },
    })),{
        
            name:"auth",
            onRehydrateStorage(){
                return(state,error)=>{
                    if(!error)state?.setHydrated()
                }
            }
        }
    ))

// immer helps us to change the states directly without making new 
// copies and then changing it it is mainly used with zustand
// it is also library of react
// inside method after set all functionalities are done
