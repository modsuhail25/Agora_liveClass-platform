import React, { useRef, useEffect } from "react";
import { useCreateRoomMutation } from "../slices/roomApiSlice";
import { WhiteWebSdk } from "@netless/white-web-sdk";

function WhiteBoard() {
  const [createRoom] = useCreateRoomMutation();
  const containerRef = useRef(null);

  useEffect(() => {
    const initWhiteboard = async () => {
      try {
        const data = await createRoom().unwrap();
        const roomUUID = data.uuid;
        const roomToken = data.token;

        const whiteWebSdk = new WhiteWebSdk({
          appIdentifier: "Uz3rUHy_EfCwKrcQj8VaJw/0QhGoxn3l-Iz6g", 
          region: "in-mum",   
          sdkDomain: "api.netless.link",
        });

        const room = await whiteWebSdk.joinRoom({
          uuid: roomUUID,
          roomToken: roomToken,
        });

        if (containerRef.current) {
          room.bindHtmlElement(containerRef.current);
        }

        console.log("✅ Whiteboard joined:", roomUUID);
      } catch (err) {
        console.error("Whiteboard init failed:", err);
      }
    };

    initWhiteboard();
  }, []);

  return (
    <div
      ref={containerRef}
      id="whiteboard"
      style={{
        width: "100%",
        height: "100vh",
        border: "2px solid #ccc",
        borderRadius: "8px",
      }}
    />
  );
}

export default WhiteBoard;
