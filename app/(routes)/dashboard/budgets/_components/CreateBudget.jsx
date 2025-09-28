// "use client"
// import React, { use, useState } from 'react'
// import {
//     Dialog,
//     DialogClose,
//     DialogContent,
//     DialogDescription,
//     DialogFooter,
//     DialogHeader,
//     DialogTitle,
//     DialogTrigger,
// } from "@/components/ui/dialog"
// import EmojiPicker from 'emoji-picker-react'
// import { Button } from '@/components/ui/button'
// import { Input } from '@/components/ui/input'
// import { Budgets } from '@/utils/schema'
// import { useUser } from '@clerk/nextjs'
// import { toast } from 'sonner'
// import { db } from '@/utils/dbConfig'

// const CreateBudget = () => {

//     const [emojiIcon, setEmojiIcon] = useState('🙂');
//     const [openEmojiPicker, setOpenEmojiPicker] = useState(false);

//     const [name,setName]=useState();
//     const [amount,setAmount]=useState();

//     const {user}=useUser();
//     const onCreateBudget=async()=>{
//         const result=await db.insert(Budgets)
//         .values({
//             name: name,
//             amount: parseFloat(amount),
//             emoji: emojiIcon,
//             createdBy:user?.primaryEmailAddress?.emailAddress
//         }).returning({insertedId:Budgets.id});
//         if(result){
//             toast.success("New Budget Created")
//         }
//     }

//     return (
//         <div>
//             <Dialog>
//                 <DialogTrigger asChild>
//                     <div className='border-dashed border-2 border-gray-400 rounded-lg p-5 flex flex-col items-center justify-center cursor-pointer hover:border-gray-600 hover:bg-gray-100 transition
//     hover:shadow-md'>
//                         <h2 className='text-3xl'>+</h2>
//                         <h2>Create New Budget</h2>
//                     </div>
//                 </DialogTrigger>
//                 <DialogContent>
//                     <DialogHeader>
//                         <DialogTitle>Create New Budget</DialogTitle>
//                         <DialogDescription>
//                             Use the form below to create a new budget. Select an emoji and enter an amount.
//                         </DialogDescription>
//                     </DialogHeader>
//                     <div className='mt-5'>
//                         <Button
//                             variant="outline"
//                             size="lg"
//                             className="text-2xl"
//                             onClick={() => setOpenEmojiPicker(!openEmojiPicker)}
//                         >
//                             {emojiIcon}
//                         </Button>
//                         <div className='absolute z-50 mt-2'>
//                             <EmojiPicker
//                                 open={openEmojiPicker}
//                                 onEmojiClick={(e) => {
//                                     setEmojiIcon(e.emoji)
//                                     setOpenEmojiPicker(false)
//                                 }}
//                             />
//                         </div>
//                         <div className='mt-4'>
//                            <h2 className='text-black font-semibold my-1'>Budget Name</h2>
//                            <Input placeholder="e.g. Home Decor" onChange={(e)=>setName(e.target.value)}/>
//                         </div>
//                         <div className='mt-4'>
//                            <h2 className='text-black font-semibold my-1'>Budget Amount</h2>
//                            <Input type="number" placeholder="e.g. 5000$" onChange={(e)=>setAmount(e.target.value)}/>
//                         </div>
//                     </div>
//                     <DialogFooter className="mt-5">
//                         <DialogClose asChild>
//                            <Button 
//                                 onClick={onCreateBudget}
//                                 className="w-full bg-indigo-600 hover:bg-indigo-700 text-white hover:shadow-sm"
//                                 disabled={!(name && amount)}
//                            >
//                                 Create Budget
//                            </Button>
//                         </DialogClose>
//                     </DialogFooter>

//                 </DialogContent>
//             </Dialog>
//         </div>
//     )
// }

// export default CreateBudget

"use client"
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
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useUser } from '@clerk/nextjs'
import { toast } from 'sonner'
// Import the Server Action instead of the database config
import { createBudget } from '@/utils/actions'
import moment from 'moment'

const CreateBudget = ({refreshData}) => {
    const [emojiIcon, setEmojiIcon] = useState('🙂');
    const [openEmojiPicker, setOpenEmojiPicker] = useState(false);
    const [name, setName] = useState('');
    const [amount, setAmount] = useState('');
    const [loading, setLoading] = useState(false);
    
    const { user } = useUser();

    /**
     * This function now calls the secure Server Action
     */
    const onCreateBudget = async () => {
        setLoading(true);
        const result = await createBudget({
            name: name,
            amount: parseFloat(amount),
            icon: emojiIcon,
            createdBy: user?.primaryEmailAddress?.emailAddress
        });
        setLoading(false);

        if (result.success) {
            refreshData()
            toast.success("New Budget Created");
            setName('');
            setAmount('');
            setEmojiIcon('🙂');
        } else {
            toast.error(result.error || "Something went wrong.");
        }
    }

    return (
        <div>
            <Dialog>
                <DialogTrigger asChild>
                    <div className='border-dashed border-2 border-gray-400 rounded-lg p-5 flex flex-col items-center justify-center cursor-pointer hover:border-gray-600 hover:bg-gray-100 transition
    hover:shadow-md h-full'>
                        <h2 className='text-3xl font-bold text-indigo-700'>+</h2>
                        <h2>Create New Budget</h2>
                    </div>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Create New Budget</DialogTitle>
                        <DialogDescription>
                            Use the form below to create a new budget. Select an emoji and enter an amount.
                        </DialogDescription>
                    </DialogHeader>
                    <div className='mt-5'>
                        <Button
                            variant="outline"
                            size="lg"
                            className="text-2xl"
                            onClick={() => setOpenEmojiPicker(!openEmojiPicker)}
                        >
                            {emojiIcon}
                        </Button>
                        <div className='absolute z-50 mt-2'>
                            <EmojiPicker
                                open={openEmojiPicker}
                                onEmojiClick={(e) => {
                                    setEmojiIcon(e.emoji);
                                    setOpenEmojiPicker(false);
                                }}
                            />
                        </div>
                        <div className='mt-4'>
                            <h2 className='text-black font-semibold my-1'>Budget Name</h2>
                            <Input placeholder="e.g. Home Decor" value={name} onChange={(e) => setName(e.target.value)} />
                        </div>
                        <div className='mt-4'>
                            <h2 className='text-black font-semibold my-1'>Budget Amount</h2>
                            <Input type="number" placeholder="e.g. ₹ 5000" value={amount} onChange={(e) => setAmount(e.target.value)} />
                        </div>
                    </div>
                    <DialogFooter className="mt-5">
                        <DialogClose asChild>
                            <Button
                                onClick={onCreateBudget}
                                disabled={loading || !(name && amount)}
                                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white hover:shadow-md"
                            >
                                {loading ? "Creating..." : "Create Budget"}
                            </Button>
                        </DialogClose>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    )
}

export default CreateBudget;