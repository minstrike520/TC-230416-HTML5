def attack(initiator,opponent):
    dmg = initiator.atk-opponent.dfc
    opponent.hp -= dmg
    print(f"{initiator.client.name}對{opponent.client.name}造成了{dmg}點傷害！！")

def heal(initiator):
    dmg = initiator