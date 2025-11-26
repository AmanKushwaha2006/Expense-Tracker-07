/*"use client";

import React, { useState } from 'react'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import EmojiPicker from 'emoji-picker-react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

import { createBudget } from "@/app/actions/createBudget";
import { useUser } from '@clerk/nextjs'
import { toast } from "sonner"

function CreateBudget({ onBudgetCreated }) {

  
    
  const [emojiIcon,setEmojiIcon]=useState('💰');
  const [openEmojiPicker,setEmojiPicker]=useState(false);

  const [name,setName]=useState();
  const [amount,setAmount]=useState();


  const {user}=useUser();
  const onCreateBudget=async()=>{
    if (!user) return toast.error("User not signed in");*/

    /*
      name,
      amount: Number(amount),
      createdBy:user?.primaryEmailAddress?.emailAddress,
      icon:emojiIcon
    });/*.returning({insertedId:Budgets.id})*/

   /* if (onBudgetCreated) {
  onBudgetCreated();   // tells BudgetList to refresh
}


    if(result.success)
    {
      toast('New Budget Created!')
       // reset form
      setName('');
      setAmount('');
      setEmojiIcon('💰');
      setEmojiPicker(false);
    }
     else {
      toast.error("Failed to create budget: " + result.error);
      console.error(result.error);
    }
  };

  return (
    <div>
     
        <Dialog>
  <DialogTrigger asChild><div className='bg-slate-100 p-10 rounded-md items-center flex flex-col border-2 mt-2 border-dashed cursor-pointer hover:shadow-md'>
        <h2 className='text-3xl'>+</h2>
        <h2>Create New Budget</h2>
         </div></DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Create New Budget</DialogTitle>
      <DialogDescription>
        <Button variant="outline"
        
        className="text-lg" 
        onClick={()=>setEmojiPicker(!openEmojiPicker)}>
          {emojiIcon}</Button>
         <div className='absolute'>
         <EmojiPicker
           open={openEmojiPicker}
           onEmojiClick={(e)=>{setEmojiIcon(e.emoji)
            setEmojiPicker(false);
           }}
         /> 
         </div>
         <div className='mt-2'>
          <h2 className='text-black font-medium my-1'>Budget Name</h2>
          <Input placeholder="e.g. Home loan" 
          onChange={(e)=>setName(e.target.value)}/>

         </div>
         <div className='mt-2'>
          <h2 className='text-black font-medium my-1'>Budget Amount</h2>
          <Input
          type="number"
           placeholder="e.g. 1000$" 
          onChange={(e)=>setAmount(e.target.value)} />
         </div>
         
      </DialogDescription>
    </DialogHeader>
     
        <DialogFooter className="sm:justify-start">
          <DialogClose asChild>
            
             <Button 
           disabled={!(name&&amount)}
           onClick={onCreateBudget}
         className='text-white font-medium my-1 mt-4'>Create Budget</Button>
           
          </DialogClose>
        </DialogFooter>
      
      
  </DialogContent>
</Dialog>
     
    </div>
  )
}

export default CreateBudget/*  

*/

"use client";

import React, { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog"
import EmojiPicker from 'emoji-picker-react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { createBudget } from "@/app/actions/createBudget";
import { useUser } from '@clerk/nextjs'
import { toast } from "sonner"

function CreateBudget({ onBudgetCreated }) {

  const [emojiIcon, setEmojiIcon] = useState('💰');
  const [openEmojiPicker, setEmojiPicker] = useState(false);

  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');

  const [openDialog, setOpenDialog] = useState(false);

  const { user } = useUser();

  const onCreateBudget = async () => {
    if (!user) return toast.error("User not signed in");

    const result = await createBudget({
      name,
      amount: Number(amount),
      createdBy: user?.primaryEmailAddress?.emailAddress,
      icon: emojiIcon
    });

    if (result.success) {
      toast.success("New Budget Created!");

      // reset form
      setName('');
      setAmount('');
      setEmojiIcon('💰');
      setEmojiPicker(false);

      // close dialog
      setOpenDialog(false);

      // refresh budget list
      if (onBudgetCreated) onBudgetCreated();

    } else {
      toast.error("Failed to create budget: " + result.error);
    }
  };

  return (
    <Dialog open={openDialog} onOpenChange={setOpenDialog}>
      
      <DialogTrigger asChild>
        <div className='bg-slate-100 p-10 rounded-md items-center flex flex-col border-2 mt-2 border-dashed cursor-pointer hover:shadow-md'>
          <h2 className='text-3xl'>+</h2>
          <h2>Create New Budget</h2>
        </div>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create New Budget</DialogTitle>
        </DialogHeader>

        {/* ---- Emoji Picker ---- */}
        <div className="my-3">
          <Button 
            variant="outline"
            className="text-lg" 
            onClick={() => setEmojiPicker(!openEmojiPicker)}
          >
            {emojiIcon}
          </Button>

          {openEmojiPicker && (
            <div className="absolute z-50">
              <EmojiPicker
                onEmojiClick={(e) => {
                  setEmojiIcon(e.emoji);
                  setEmojiPicker(false);
                }}
              />
            </div>
          )}
        </div>

        {/* ---- Budget Name ---- */}
        <div className='mt-2'>
          <p className='text-black font-medium my-1'>Budget Name</p>
          <Input 
            placeholder="e.g. Home Loan"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        {/* ---- Budget Amount ---- */}
        <div className='mt-2'>
          <p className='text-black font-medium my-1'>Budget Amount</p>
          <Input
            type="number"
            placeholder="e.g. 5000"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <DialogFooter className="sm:justify-start mt-3">
          <Button 
            disabled={!(name && amount)}
            onClick={onCreateBudget}
            className='text-white font-medium'
          >
            Create Budget
          </Button>
        </DialogFooter>

      </DialogContent>
    </Dialog>
  );
}

export default CreateBudget;
