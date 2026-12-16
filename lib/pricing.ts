import type {Package} from "@/types/package";

export const ADDITIONAL_GAME_PRICE = 5;

export function getDatePriceAdjustment(date: string | null): number {
    if (!date) {
        return 0;
    }
    const [year, month, day] = date.split("-").map(Number);
    const selectedDate = new Date(year, month - 1, day);
    const dayOfWeek = selectedDate.getDay(); // 0 - Sunday to 6 - Saturday

    if (dayOfWeek === 3)return -3;
    if (dayOfWeek >=5) return 4;

    return 0;
} 

export function calculatedBookingTotal(SelectPackage:Package | undefined, players:number, additionalGames:number, date:string | null): number {
    if (!SelectPackage) {
        return 0;
    }
    // Variable pricing based on the date of the booking
    const dateAdjustment = getDatePriceAdjustment(date);

    const additionalGamesCost = additionalGames * ADDITIONAL_GAME_PRICE;
    const playerCost = SelectPackage.pricePerPlayer + additionalGamesCost + dateAdjustment;

    return playerCost * players;
}

