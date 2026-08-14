<?php

if (
    !isset($_POST["num1"]) ||
    !isset($_POST["operator"]) ||
    !isset($_POST["num2"])
) {
    echo "Missing data";
    exit;
}

$num1 = $_POST["num1"];
$operator = $_POST["operator"];
$num2 = $_POST["num2"];


switch ($operator) {

    case "+":
        $result = $num1 + $num2;
        break;

    case "-":
        $result = $num1 - $num2;
        break;

    case "*":
        $result = $num1 * $num2;
        break;

    case "/":

        if ($num2 == 0) {
            $result = "Cannot divide by 0";
        } else {
            $result = $num1 / $num2;
        }

        break;

    default:
        $result = "Invalid operator";
}


echo $result;

?>