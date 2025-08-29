import expressAsyncHandler from "express-async-handler";
import axios from "axios";
import { generateToken } from "../utils/utils.js";


const createClass = expressAsyncHandler(async (req, res) => {
  try {
    const options = {
      method: "POST",
      url: "https://api.netless.link/v5/rooms",
      headers: {
        token: process.env.AGORA_WHITEBOARD_SDK_TOKEN,
        "Content-Type": "application/json",
        region: "in-mum",
      }, 
      data: {
        isRecord: false,
      },
    };

   let response =  await axios(options)
      .then((response) => {
        return response.data
      })
      .catch((error) => {
        console.error(error);
      });

      // console.log(response)

      let token = await generateToken(response.uuid)

      let data = {
        uuid:response.uuid,
        token : token,
        teamUUID : response.teamUUID
      }

      console.log(data)

      res.json(data)

  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ error: "Room creation failed" });
  }
});

export { createClass };
