import skills
import inspect

def get_param(func, inspect=inspect):
    raise 


class Client:
    def __init__(self,name:str):
        self.name = name

class Player:
    def __init__(self, id:int, client:Client, hp:int, atk:int, dfc:int, skills:list[str]):
        self.id = id
        self.client = client
        self.hp = hp
        self.atk = atk
        self.dfc = dfc
        self.skills = skills
        self.buffs = {}
        self.debuffs = {}
    
    @classmethod
    def mock(cls,id,client):
        return cls(
            id,
            client,
            100,
            10,
            5,
            [
                "attack",
                "heal"
            ]
        )


class Stage:
    def __init__(self,map:list[list]):
        self.map = map

class Game:
    class Stunned(Exception):
        "Current player could not do anything else this turn."
        def __init__(self,player):
            self.player = player
    class SkillNotOwned(Exception):
        "Current player does not have the function the client is trying to cast."
        def __init__(self,player,skill_name):
            self.player = player
            self.skill_name = skill_name

    @property
    def stage_statement(self):
        raise NotImplementedError
        '''
        map_with_player = []
        for y in range(len(self.stage.map)):
            map_with_player.append([])
            for x in range(len(self.stage.map)[0]):
                if 
                map_with_player[-1]
        '''

        return 

    def get_param(self,skill):
        return [param.name for param in inspect.signature(skill).parameters.values()][1:] #ignore initiator

    def __init__(self, stage):
        self.stage = stage
        self.now_player = None
        self.player_list = []

    def appendPlayer(self, player: Player):
        if not self.player_list:
            self.now_player = player
        self.player_list.append(player)

    def determine_premove_effect(self) -> None:
        if self.now_player.debuffs.get("stunned"):
            raise self.Stunned(self.now_player.client.name)
        print(f"{self.now_player.client.name} doesn't have any premove effect!")

    def move(self,position:list[int,int]):
        raise NotImplementedError
    
    def choose_skill(self,skill_name:str) -> list[str]:
        if not (skill_name in self.now_player.skills):
            raise self.SkillNotOwned(self.now_player.client.name,skill_name)
        self.now_player.skill_to_cast = eval(f"skills.{skill_name}")
        return self.get_param(eval(f"skills.{skill_name}"))
    #returns the list of parameters of the requested skill

    def cast_skill(self,**kwargs) -> None:
        self.now_player.skill_to_cast(self.now_player,kwargs)
        del self.now_player.skill_to_cast



    def turn_end(self):

        pass

class Runtime:
    def __init__(self,game:Game,terminal_output=True) -> None:
        self.game = game
        self.terminal_output = terminal_output    

    def console_log(self,text):
        if not self.terminal_output:
            return 0
        print(text)


    def client_input(self,prompt): #Varies when the platform changes
        while True:
            self.console_log(prompt)
            msg = input()
            if prompt == "/show stage":
                print(self.game.stage_statement)
            if prompt == "/show players status":
                for player in self.game.player_list:
                    print(f"{player.id}:{player.__dict__}")
            if msg:
                return msg

    def initiate(self):
        self.console_log("#############GAME START################")
        while True:
            self.console_log(f"{self.game.now_player.client.name}'s turn!")
            
            try:
                self.game.determine_premove_effect()
            except Game.Stunned as stunned:
                self.console_log(f"{stunned.player} is stunned!")
                self.game.turn_end()
            
            self.console_log("---Move session---") #not implemented
            inp = self.client_input(f"To where you want to move, {self.game.now_player.client.name}?")
            print(f"{self.game.now_player.client.name} tried to move to [{inp}], but nothing happened.")

            self.console_log("---action session---")
            skill_params = []
            skill_kwargs = {}
            while True:
                skill_name = self.client_input(f"Choose a skill to cast!")
                try:
                    skill_params = self.game.choose_skill(skill_name)
                    break
                except Game.SkillNotOwned as not_owned:
                    self.console_log(f"{not_owned.player},you do not have this skill: {not_owned.skill_name}!")
                    continue
            self.console_log(f"Casting: {self.game.now_player.skill_to_cast.__name__}")
            if not skill_params:
                break
            for param in skill_params:
                skill_kwargs[param] = self.client_input(f"{param}: ")
            self.game.cast_skill(**skill_kwargs)
            

            
            '''
            1. 輸出提示字
            2. 輸入技能名稱
            3. 判別角色是否擁有技能 (有：繼續，無：跳回1.)
            4. 傳回技能需求的引數(如施放位置、指定玩家...)


            '''
            


            

            raise NotImplementedError()

    

def main():
    stage_data = [[0,0,0],[0,0,0],[0,0,0]]
    stage = Stage(stage_data)
    game = Game(stage=stage)
    game.appendPlayer(Player.mock(1,Client("Steve")))
    game.appendPlayer()
    runtime = Runtime(game=game)
    runtime.initiate()

if __name__ == "__main__":
    main()

## ideas
'''
Maybe I can turn all the effects to class then I can use them with catching exception to process them!
'''






'''
# at runtime



'''