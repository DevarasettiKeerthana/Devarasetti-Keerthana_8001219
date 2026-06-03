import java.sql.*;

public class TransactionExample {

    public static void main(String[] args) {

        try {
            Class.forName("com.mysql.cj.jdbc.Driver");

            String url = "jdbc:mysql://localhost:3306/cherry";
            String user = "root";
            String password = "Keerthana@123";

            Connection con =
                DriverManager.getConnection(url, user, password);

            // Start Transaction
            con.setAutoCommit(false);

            try {

                // Debit amount from Account 101
                PreparedStatement debit =
                    con.prepareStatement(
                        "UPDATE accounts SET balance = balance - ? WHERE accno = ?");

                debit.setInt(1, 2000);
                debit.setInt(2, 101);
                debit.executeUpdate();

                // Credit amount to Account 102
                PreparedStatement credit =
                    con.prepareStatement(
                        "UPDATE accounts SET balance = balance + ? WHERE accno = ?");

                credit.setInt(1, 2000);
                credit.setInt(2, 102);
                credit.executeUpdate();

                // Commit Transaction
                con.commit();

                System.out.println("Money Transfer Successful!");

            } catch(Exception e) {

                con.rollback();

                System.out.println("Transaction Failed!");
            }

            con.close();

        } catch(Exception e) {
            e.printStackTrace();
        }
    }
}