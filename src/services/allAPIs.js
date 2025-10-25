import { commonAPI } from "./commonAPI";
import { serverURL } from "./serverURL";

export const addRegistrationAPI = async (reqBody) => {
  return await commonAPI("POST", `${serverURL}/registrations`, reqBody);
};


export const getAllRegistrationsAPI = async () => {
  return await commonAPI("GET", `${serverURL}/registrations`);
};


export const deleteRegistrationAPI = async (id) => {
  return await commonAPI("DELETE", `${serverURL}/registrations/${id}`);
};