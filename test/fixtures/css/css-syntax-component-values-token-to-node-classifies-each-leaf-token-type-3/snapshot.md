## tokenizes: tokens

```
dimension[0,4|0,2|2,4]integer end=4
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
Dimension[0,4] name="px" value=10 integer name[2,4] value[0,2]
```

## prints {"mode":"copy"}: code

```
10px
```
