import React from 'react'
import { FaFileLines } from "react-icons/fa6";
import { LuDownload } from "react-icons/lu";
import { IoIosClose } from "react-icons/io";
import { motion, scale } from "framer-motion"

const Card = ({data, reference}) => {
  return (
    <motion.div 
    drag
    dragConstraints={reference}
    whileDrag={{scale:1.1}}
    dragElastic={0.1}
    dragTransition={{ bounceStiffness: 100,  bounceDamping: 30 }}
    className='relative shrink-0 w-60 h-72 bg-zinc-900/90 rounded-[45px] text-white py-10 px-8 overflow-hidden cursor-pointer'>
        <FaFileLines />
        <p className='text-sm mt-5 leading-tight'>{data.desc}</p>
        <div className="footer absolute bottom-0  w-full h-20 left-0 py-3  mb-5 flex flex-col gap-3">
            <div className=' flex items-center justify-between mb-1 px-8 '>
                <h5>{data.filesize}</h5>
                <span className='w-7 h-7 bg-zinc-600 rounded-full flex items-center justify-center'>
                    {data.close ? <IoIosClose size=".7em" color='#fff' /> : <LuDownload size=".7em" color='#fff' /> }
                    
                </span>
    
            </div>

            {
                data.tag.isOpen && (
                    <div className={`tag w-full ${data.tag.tagColor == 'blue' ? "bg-blue-600" : "bg-green-600"} py-3 flex items-center justify-center`}>
                    <h3 className='text-sm font-semibold'>{data.tag.tagTitle}</h3>
                </div>
                ) 
            }

            

            

        </div>
    </motion.div>

  )
}

export default Card
