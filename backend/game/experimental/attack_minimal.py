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

    def __str__(self):
        return self.name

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
    "1", #choose skill
    "1" #choose the number of the opponent
])

def request_input():
    return next(inputs)

def enumerate_and_select(list, inp, counting=True, skipping=[]):# *assumed that the input is legal
    options = []
    number = 1
    for i in range(list.__len__()):
        if list[i] in skipping:
            continue
        options.append(list[i])
        if counting:
            print(f"{number}. {list[i]}")
            number += 1
        else:
             print(f"{list[i].name}")
    selection = int(inp)
    return options[selection-1]

print("#choose a skill to start!")
skill_to_cast = enumerate_and_select(now_player.skills, request_input())

print("let me see what you've chosen...")
if skill_to_cast == "attack":
    print("oo you choosed attack! who are you going to attack?")
    target = enumerate_and_select(players,request_input())

    attack(now_player,target)
    print(f"#You attacked {target.name}!")