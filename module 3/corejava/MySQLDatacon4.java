import java.sql.*;

class MySQLDatacon4 {
    public static void main(String args[]) {
        try {
            String url = "jdbc:mysql://localhost:3306/cherry";
            String user = "root";
            String password = "Keerthana@123";

            Connection con =
                DriverManager.getConnection(url, user, password);

            PreparedStatement pstmt =
                con.prepareStatement(
                    "insert into emp1 values(?,?,?)");

            pstmt.setInt(1,11);
            pstmt.setString(2,"Aakash");
            pstmt.setInt(3,5000);
            pstmt.executeUpdate();

            pstmt.setInt(1,12);
            pstmt.setString(2,"Arjun");
            pstmt.setInt(3,7000);
            pstmt.executeUpdate();

            System.out.println("Records Inserted Successfully!");

            con.close();
        }
        catch(Exception e) {
            e.printStackTrace();
        }
    }
}