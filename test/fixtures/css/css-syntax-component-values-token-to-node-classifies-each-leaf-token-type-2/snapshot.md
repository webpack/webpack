## tokenizes: tokens

```
percentage[0,3|0,2]integer end=3
```

## parses: tree

```
Stylesheet[0,3]
```

## parses: errors

```
error[3,3]:eof-in-qualified-rule
```

## parses {"entry":"parseAComponentValue"}: tree

```
Percentage[0,3] value=50 integer value[0,2]
```

## prints {"mode":"copy"}: code

```
50%
```
