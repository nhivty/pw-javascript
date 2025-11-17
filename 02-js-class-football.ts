class Player {
    id: number;
    name: string;
    position: string;

    constructor(id: number, name: string, position: string) {
        this.id = id;
        this.name = name;
        this.position = position;
    }

    getPlayerInfo(): string {
        return `${this.name} (${this.position})`;
    }
}

class Team {
    name: string;
    players: Player[]; 

    constructor(name: string) {
        this.name = name;
        this.players = []; 
    }

    addPlayer(player: Player) {
        this.players.push(player);
    }

    listPlayers() {
        this.players.forEach((player, index) => {
            // Truy cập đúng biến 'player' trong vòng lặp
            console.log(`${index + 1}. ${player.getPlayerInfo()}`); 
        });
        
        console.log(`Tổng số cầu thủ: ${this.players.length}`);
    }
}