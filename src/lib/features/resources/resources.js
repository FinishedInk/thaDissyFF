// Links shown on the Resources page. Edit freely.
import { dynasty } from '$lib/utils/leagueInfo';

export { dynasty };

const today = new Date();
export const resources = [
    {
        name: "FTN Fantasy",
        url: "https://www.ftnfantasy.com/nfl",
        icon: "insights",
        premium: true,
        separator: true,
    },
    {
        name: "The Fantasy Footballers",
        url: "https://www.thefantasyfootballers.com/",
        icon: "podcasts",
        premium: true,
        separator: true,
    },
    {
        name: "FantasyPros Dynasty Trade Value Chart",
        url: `https://www.fantasypros.com/${today.getFullYear()}/${today.getMonth() + 1}/fantasy-football-rankings-dynasty-trade-value-chart-${today.toLocaleString('default', { month: 'long' }).toLowerCase()}-${today.getFullYear()}-update/`,
        icon: "assessment",
        premium: false,
        separator: true,
        dynastyOnly: true,
    },
    {
        name: "League Mate",
        url: "https://www.leaguemate.fyi/league/1310420611469697024",
        icon: "calculate",
        premium: false,
        separator: true,
        dynastyOnly: true,
    },
];
