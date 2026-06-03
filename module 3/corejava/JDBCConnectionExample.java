import java.sql.*;
public class JDBCConnectionExample {
    public static void main(String[] args) {
        try {
            Class.forName("com.mysql.cj.jdbc.Driver");

            String url = "jdbc:mysql://localhost:3306/cherry";
            String user = "root";
            String password = "Keerthana@123";

            Connection con =
                DriverManager.getConnection(url, user, password);

            Statement stmt = con.createStatement();

            ResultSet rs =
                stmt.executeQuery("SELECT * FROM students");

            while(rs.next()) {
                System.out.println(
                    "ID: " + rs.getInt("id") +
                    " Name: " + rs.getString("name")
                );
            }

            con.close();
        }
        catch(Exception e) {
            e.printStackTrace();
        }
    }
}