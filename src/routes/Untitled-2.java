/* Client Application Program */

import java.net.*;
import java.io.*;

public class ClientApp {

    public static void main(String args[]) throws Exception {

        Socket socket;
        boolean f;

        // Connecting to server
        socket = new Socket("127.0.0.1", 75);

        DataInputStream input;

        f = true;

        // Reading from server
        input = new DataInputStream(socket.getInputStream());

        // Sending to server
        PrintStream output;
        output = new PrintStream(socket.getOutputStream());

        while (f) {

            String temp, data;

            System.out.println("Send message to the server:");

            DataInputStream user_input =
                    new DataInputStream(System.in);

            temp = user_input.readLine();

            // Sending message to server
            output.println(temp);

            if (temp.equals("quit")) {
                f = false;
            } else {

                // Reading server reply
                data = input.readLine();

                if (data.equals("quit")) {
                    f = false;
                } else {

                    System.out.println("Server Message: " + data);
                }
            }
        }

        output.close();
        input.close();
        socket.close();

        System.out.println("Client closed.");
    }
}