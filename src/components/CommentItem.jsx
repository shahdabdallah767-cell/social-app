import React from 'react'
import { CardHeader, Divider } from "@heroui/react";
import { convertDate } from "../utilites/formatedate";
import { useContext } from "react";
import { authContext } from "../context/AuthContext";


export default function CommentItem({ comment }) {
    
    const { userData } = useContext(authContext)    

    const STATIC_IMAGE = "https://www.istockphoto.com/illustrations/facebook-profile-icon";

    return (
        <>
            <CardHeader className="flex gap-3 justify-between w-full items-center">
                <div className=''>
                    <div>
                        <img
                            alt={comment?.commentCreator?.name}
                            height={50}
                            className="rounded-full object-cover"
                            src={comment?.commentCreator?.photo}
                            width={50}
                            onError={(e) => {
                                e.target.src = STATIC_IMAGE;
                            }}
                        />
                        <div className="flex flex-col">
                            <p className="text-sm">{comment?.commentCreator?.name}</p>
                            <p className="text-xs text-default-600">{convertDate(comment?.createdAt)}</p>
                        </div>

                    </div>
                    <div>
                        <img src={comment?.image} alt="" />
                        <p className='text-sm font-light ms-2 mt-3'>{comment?.content}</p>
                    </div>
                </div>
                <div>
                    <i className="fa-solid fa-ellipsis"></i>
                </div>
            </CardHeader>
        </>
    )
}
