public class BytecodeDemo {
    public void showMessage() {
        System.out.println("Hello from Bytecode Demo");
    }
    public static void main(String[] args) {
        BytecodeDemo obj = new BytecodeDemo();
        obj.showMessage();
    }
}