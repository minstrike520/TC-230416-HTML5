'''
FOLLOW THE RULES:

DO NOT IMPLEMENT ANYTHING BEFORE YOU FINISH WHAT YOU ARE WORKING ON
'''
'''Todo
make a list of skills
make an exception: when player chooses a skill which does not exist

'''


class Player:
    def __init__(self,name,hp,atk,dfc):
        self.name = name
        self.hp = hp
        self.atk = atk
        self.dfc = dfc
        self.skills = ["attack","heal","magic"]

def attack(initiator, target):
    pass
def heal():
    pass
def magic():
    pass
def stun():
    pass

player_1 = Player(name="lol",hp=100,atk=10,dfc=5)
player_2 = Player(name="foo",hp=100,atk=10,dfc=5)
player_3 = Player(name="bar",hp=100,atk=10,dfc=5)
player_4 = Player(name="nun",hp=100,atk=10,dfc=5)

players = [player_1,player_2,player_3,player_4]

#### SIMULATES THE CONSOLE INPUT ####
now_player = players[1]
inputs = iter([ 
    "attack", #choose skill
    "1" #choose the number of the opponent
])

def request_input():
    return next(inputs)

    

print("#choose a skill to start!")

while True:
    skill_to_cast = request_input()
    if not skill_to_cast in now_player.skills:
        print("U dont hav this skill! Select again.")
        continue
    break


print("let me see what you've chosen...")
if skill_to_cast == "attack":
    print("oo you choosed attack! who are you going to attack?")
    number = 1
    options = []
    for i in range(players.__len__()):
        if players[i] == now_player:
            continue
        options.append(players[i])
        print(f"{number}. {players[i].name}")
        number += 1
    print("#choose the opponent from above.")
    
    selection = int(request_input()) # *assumed that the input is legal
    target = options[selection-1]

    attack(now_player,target)
    print(f"#You attacked {target.name}!")