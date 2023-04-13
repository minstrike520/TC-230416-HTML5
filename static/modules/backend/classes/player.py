class Player:
    def __init__(self, name: str, pos: list, hp: int,
        atk: int, dfc: int, maxstep: int, buffs: dict
    ) -> None:
        self.name = name
        self.pos = pos
        self.hp = hp
        self.atk = atk
        self.dfc = dfc
        self.maxstep = maxstep
        self.buffs = buffs