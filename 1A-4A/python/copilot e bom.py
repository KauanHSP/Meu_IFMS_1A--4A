import keyboard
import pyautogui
import time

# Função para mover o mouse
def mover_mouse(direcao):
    x, y = pyautogui.position()
    if direcao == "direita":
        pyautogui.moveTo(x + 100, y)
    elif direcao == "esquerda":
        pyautogui.moveTo(x - 100, y)
    elif direcao == "cima":
        pyautogui.moveTo(x, y - 100)
    elif direcao == "baixo":
        pyautogui.moveTo(x, y + 100)

# Função para digitar texto
def escrever_texto():
    pyautogui.typewrite("Texto inserido automaticamente!")

# Função para deletar (simulando backspace)
def deletar_texto():
    pyautogui.press("backspace")

print("Pressione 's' para iniciar, 'q' para sair.")

# Loop principal
while True:
    if keyboard.is_pressed("s"):  # Inicia execução
        print("Execução iniciada. Use as teclas para controlar.")
        while True:
            if keyboard.is_pressed("d"):
                mover_mouse("direita")
                time.sleep(0.2)
            if keyboard.is_pressed("a"):
                mover_mouse("esquerda")
                time.sleep(0.2)
            if keyboard.is_pressed("w"):
                mover_mouse("cima")
                time.sleep(0.2)
            if keyboard.is_pressed("s"):
                mover_mouse("baixo")
                time.sleep(0.2)
            if keyboard.is_pressed("e"):
                escrever_texto()
                time.sleep(0.2)
            if keyboard.is_pressed("x"):
                deletar_texto()
                time.sleep(0.2)
            if keyboard.is_pressed("q"):  # Finaliza execução
                print("Execução finalizada.")
                break
        break
