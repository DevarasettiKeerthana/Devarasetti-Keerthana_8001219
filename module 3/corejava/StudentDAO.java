import java.sql.*;
public class StudentDAO {
    public static void main(String[] args) {
        try {
            Class.forName("com.mysql.cj.jdbc.Driver");
            String url = "jdbc:mysql://localhost:3306/cherry";
            String user = "root";
            String password = "Keerthana@123";
            Connection con =
                DriverManager.getConnection(url, user, password);
            // Insert Record
            PreparedStatement pstmt =
                con.prepareStatement(
                    "INSERT INTO students VALUES(?,?)");
            pstmt.setInt(1, 3);
            pstmt.setString(2, "Arjun");
            pstmt.executeUpdate();
            System.out.println("Record Inserted Successfully!");
            // Update Record
            PreparedStatement pstmt2 =
                con.prepareStatement(
                    "UPDATE students SET name=? WHERE id=?");
            pstmt2.setString(1, "Arjun Kumar");
            pstmt2.setInt(2, 3);
            pstmt2.executeUpdate();
            System.out.println("Record Updated Successfully!");
        }
        catch(Exception e) {
            e.printStackTrace();
        }
    }
}