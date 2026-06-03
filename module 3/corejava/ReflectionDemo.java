import java.lang.reflect.InvocationTargetException;
import java.lang.reflect.Method;
import java.lang.reflect.Parameter;
public class ReflectionDemo {
    public void displayMessage(String name) {
        System.out.println("Hello " + name + " from Reflection!");
    }
    public static void main(String[] args) {
        try {
            Class<?> cls = Class.forName("ReflectionDemo");
            System.out.println("Class Name: " + cls.getName());
            Method[] methods = cls.getDeclaredMethods();
            for (Method method : methods) {
                System.out.println("\nMethod Name: " + method.getName());
                System.out.print("Parameters: ");
                Parameter[] params = method.getParameters();
                if (params.length == 0) {
                    System.out.println("None");
                } else {
                    for (Parameter p : params) {
                        System.out.print(p.getType().getSimpleName() + " " + p.getName() + " ");
                    }
                    System.out.println();
                }
                if (method.getName().equals("displayMessage")) {
                    method.invoke(new ReflectionDemo(), "Cherishma");
                }
            }
        }
        catch (ClassNotFoundException | IllegalAccessException |
               InvocationTargetException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}