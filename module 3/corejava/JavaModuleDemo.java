class MessageUtil {
    public static String getMessage() {
        return "Hello from Utils Module";
    }
}
public class JavaModuleDemo {
    public static void main(String[] args) {
        System.out.println("Greetings Module Started");
        System.out.println(MessageUtil.getMessage());
    }
}