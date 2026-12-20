## tokenizes: tokens

```
percentage[0,4|0,3]integer end=4
```

## parses: tree

```
Stylesheet[0,4]
```

## parses: errors

```
error[4,4]:eof-in-qualified-rule
```

## parses {"entry":"parseAComponentValue"}: tree

```
Percentage[0,4] value=-50 integer value[0,3]
```

## prints {"mode":"copy"}: code

```
-50%
```
