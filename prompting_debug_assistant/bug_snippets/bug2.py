#!/usr/bin/python3
# Calculate shopping discount
total = 150

if total > 100:
    discount = 10
else:
    discount = 0

final_price = total + discount

print("Original price:", total)
print("Discount:", discount)
print("Final price:", final_price)
print("Thank you for shopping!")
print("Have a nice day!")