import restaurant from "../data/restaurant";

function isRestaurantOpen() {

    const now = new Date();

    const hour = now.getHours();

    const opening = restaurant.openingHour;

    const closing = restaurant.closingHour;

    if (closing < opening) {
        return hour >= opening || hour < closing;
    }

    return hour >= opening && hour < closing;
}

export default isRestaurantOpen;