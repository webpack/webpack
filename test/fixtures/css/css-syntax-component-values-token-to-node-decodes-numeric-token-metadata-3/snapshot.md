## tokenizes: tokens

```
number[0,2]integer end=2
```

## parses: tree

```
Stylesheet[0,2]
```

## parses: errors

```
error[2,2]:eof-in-qualified-rule
```

## parses {"entry":"parseAComponentValue"}: tree

```
Number[0,2] value=-2 integer value[0,2]
```

## prints {"mode":"copy"}: code

```
-2
```
