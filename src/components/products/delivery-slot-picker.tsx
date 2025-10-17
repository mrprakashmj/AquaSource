"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Calendar, Clock, Truck } from "lucide-react";
import { addDays, format } from "date-fns";

const generateTimeSlots = () => {
    const slots = [];
    for (let i = 9; i <= 17; i++) {
        slots.push(`${i}:00 - ${i+1}:00`);
    }
    return slots;
};

const timeSlots = generateTimeSlots();

export default function DeliverySlotPicker() {
    const today = new Date();
    const [selectedDate, setSelectedDate] = useState<Date>(today);
    const [selectedTime, setSelectedTime] = useState<string | null>(timeSlots[2]);

    const deliveryDates = [
        today,
        addDays(today, 1),
        addDays(today, 2),
    ];

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-xl flex items-center gap-2">
                    <Truck className="w-5 h-5"/>
                    Select Delivery Slot
                </CardTitle>
                <CardDescription>
                    Choose a 1-hour window for your delivery.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <Calendar className="w-4 h-4 text-muted-foreground"/>
                        <h4 className="font-semibold">Date</h4>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                        {deliveryDates.map(date => (
                            <Button 
                                key={date.toString()} 
                                variant={format(date, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd') ? 'default' : 'outline'}
                                onClick={() => setSelectedDate(date)}
                                className="flex flex-col h-auto"
                            >
                                <span className="text-sm font-normal">{format(date, 'EEE')}</span>
                                <span className="text-lg font-bold">{format(date, 'd')}</span>
                                <span className="text-sm font-normal">{format(date, 'MMM')}</span>
                            </Button>
                        ))}
                    </div>
                </div>
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <Clock className="w-4 h-4 text-muted-foreground"/>
                        <h4 className="font-semibold">Time</h4>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                        {timeSlots.map(slot => (
                            <Button 
                                key={slot}
                                variant={selectedTime === slot ? 'default' : 'outline'}
                                onClick={() => setSelectedTime(slot)}
                            >
                                {slot}
                            </Button>
                        ))}
                    </div>
                </div>
                <p className="text-sm text-muted-foreground text-center pt-2">
                    You&apos;ll receive an SMS/email update when the driver is 30 minutes away.
                </p>
            </CardContent>
        </Card>
    );
}
