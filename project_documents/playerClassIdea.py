class Player:
    def __init__(self,hp,atk,dfc) -> None:
        pass

    @classmethod
    def mage(cls):
        return cls(100,10,2)
    
    @classmethod
    def warrior(cls):
        return cls(200,6,4)
    
    @classmethod
    def rogue(cls):
        return cls(150,8,3)
    