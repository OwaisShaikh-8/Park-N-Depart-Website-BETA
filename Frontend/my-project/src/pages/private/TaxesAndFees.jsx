import React from 'react'
import { useState } from 'react';
import AddTaxModal from '../../components/AddTaxModal'
import TaxFessCard from '../../components/TaxFessCard';


const TaxesAndFees = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <div>
       <h2 className="md:text-[30px] text-[20px] leading-[100%] tracking-[0%] text-black">
        Taxes + Fees
      </h2>
      <div className='bg-[#FFFFFF] rounded-[20px] p-[20px] flex flex-col gap-[20px] mt-[20px]'>
        <div className='flex justify-between items-center'>
            <p className='text-[20px] leading-[100%] tracking-[0%] uppercase text-[#1C1C1C]'>All Taxes and fees</p>
            <button onClick={()=> setIsModalOpen(true)} className='p-[10px] rounded-[10px] font-[700] text-[12px] leading-[100%] tracking-[0%] text-white bg-[#1C1C1C]'>Add New</button>
        </div>
        <div className='grid grid-cols-2'>
            
        <TaxFessCard/>
        </div>
      </div>
      <AddTaxModal isOpen={isModalOpen} setIsOpen={setIsModalOpen}/>
    </div>
  )
}

export default TaxesAndFees
