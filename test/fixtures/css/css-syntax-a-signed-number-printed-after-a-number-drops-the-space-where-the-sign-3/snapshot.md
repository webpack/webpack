## tokenizes: tokens

```
number[0,1]integer dimension[1,5|1,3|3,5]integer end=5
```

## parses: tree

```
Stylesheet[0,5]
```

## parses: errors

```
error[5,5]:eof-in-qualified-rule
```

## parses {"entry":"parseAListOfComponentValues"}: tree

```
Number[0,1] value=0 integer value[0,1]
Dimension[1,5] name="px" value=-2 integer name[3,5] value[1,3]
```

## prints {"mode":"copy"}: code

```
0-2px
```
