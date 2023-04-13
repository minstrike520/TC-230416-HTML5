from calculations import *
from classes.player import Player
from classes.stage import Stage

class Game:
    def __init__(self, ctx, players) -> None:
        self.stage = Stage(ctx=ctx)
        self.players = players

'''
class Game:
    def __init__(self, map, players) -> None:
        self.map = map
        self.players = players
        self.nowplayer_index = 0
    
    def nowplayer(self) -> Player:
        return self.players[self.nowplayer_index]

    def move(self, destination: list):
        if is_legal_move(self.nowplayer().pos, destination, self.nowplayer().maxstep):
            pass
'''