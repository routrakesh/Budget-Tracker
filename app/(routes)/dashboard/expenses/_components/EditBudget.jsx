import { Button } from '@/components/ui/button'
import { PenBox } from 'lucide-react'
import React, { useEffect, useState } from 'react'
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
import { useUser } from '@clerk/nextjs'
import EmojiPicker from 'emoji-picker-react'
import { Input } from '@/components/ui/input'
import { db } from '@/utils/dbConfig'
import { eq } from 'drizzle-orm'
import { Budgets } from '@/utils/schema'
import { toast } from 'sonner'

const EditBudget = ({ budgetInfo, refreshData }) => {
    const [emojiIcon, setEmojiIcon] = useState(budgetInfo?.icon);
    const [openEmojiPicker, setOpenEmojiPicker] = useState(false);
    const [name, setName] = useState();
    const [amount, setAmount] = useState();
    const [loading, setLoading] = useState(false);

    const { user } = useUser();

    useEffect(
        () => {
            if (budgetInfo) {
                setEmojiIcon(budgetInfo?.icon);
                setName(budgetInfo?.name);
                setAmount(budgetInfo?.amount);
            }
        }, [budgetInfo]
    )
    async function onUpdateBudget() {
        const result = await db.update(Budgets).set({
            name: name,
            amount: amount,
            icon: emojiIcon,
        }).where(eq(Budgets.id, budgetInfo?.id))
            .returning()
        if (result) {
            refreshData()
            toast.success("Budget Updated Successfully")
        }
    }
    return (
        <div>
            <Dialog>
                <DialogTrigger asChild>
                    <Button className='bg-indigo-700 hover:bg-indigo-800 gap-2 flex p-l-2 p-r-2'><PenBox /> Edit</Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Update Budget</DialogTitle>
                        <DialogDescription>
                            Use the form below to update budget. Select an emoji and enter an amount.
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
                            <Input placeholder="e.g. Home Decor" defaultValue={budgetInfo?.name} onChange={(e) => setName(e.target.value)} />
                        </div>
                        <div className='mt-4'>
                            <h2 className='text-black font-semibold my-1'>Budget Amount</h2>
                            <Input type="number" placeholder="e.g. ₹ 5000" defaultValue={budgetInfo?.amount} onChange={(e) => setAmount(e.target.value)} />
                        </div>
                    </div>
                    <DialogFooter className="mt-5">
                        <DialogClose asChild>
                            <Button
                                onClick={onUpdateBudget}
                                disabled={loading || !(name && amount)}
                                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white hover:shadow-md"
                            >
                                {loading ? "Updating..." : "Update Budget"}
                            </Button>
                        </DialogClose>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    )
}

export default EditBudget
