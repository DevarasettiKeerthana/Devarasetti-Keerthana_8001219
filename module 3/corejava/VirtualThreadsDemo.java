import java.time.Duration;
import java.time.Instant;
public class VirtualThreadsDemo {
    public static void main(String[] args) {
        int count = 100000;
        System.out.println("Starting Virtual Threads...");
        Instant start = Instant.now();
        for (int i = 0; i < count; i++) {
            Thread.startVirtualThread(() -> {
                // lightweight task
                if (Math.random() < 0.00001) {
                    System.out.println("Virtual Thread: " + Thread.currentThread());
                }
            });
        }
        Instant end = Instant.now();
        System.out.println("Virtual Threads Time: " +
                Duration.between(start, end).toMillis() + " ms");
        System.out.println("\nNote: Virtual threads are lightweight and handled by JVM, not OS.");
    }
}