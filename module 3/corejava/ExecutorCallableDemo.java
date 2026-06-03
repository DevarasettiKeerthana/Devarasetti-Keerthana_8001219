import java.util.concurrent.*;
public class ExecutorCallableDemo {
    public static void main(String[] args) {
        ExecutorService executor = Executors.newFixedThreadPool(3);
        try {
            Callable<Integer> task1 = () -> {
                Thread.sleep(500);
                return 10 + 20;
            };
            Callable<Integer> task2 = () -> {
                Thread.sleep(300);
                return 50 * 2;
            };
            Callable<Integer> task3 = () -> {
                Thread.sleep(200);
                return 100 - 30;
            };
            Future<Integer> f1 = executor.submit(task1);
            Future<Integer> f2 = executor.submit(task2);
            Future<Integer> f3 = executor.submit(task3);
            System.out.println("Result 1: " + f1.get());
            System.out.println("Result 2: " + f2.get());
            System.out.println("Result 3: " + f3.get());
        } catch (InterruptedException | ExecutionException e) {
            System.out.println("Error: " + e.getMessage());
        } finally {
            executor.shutdown();
        }
    }
}