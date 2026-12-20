## tokenizes: tokens

```
number[0,1]integer dimension[1,6|1,4|4,6]number end=6
```

## parses: tree

```
Stylesheet[0,6]
```

## parses: errors

```
error[6,6]:eof-in-qualified-rule
```

## parses {"entry":"parseAListOfComponentValues"}: tree

```
Number[0,1] value=0 integer value[0,1]
Dimension[1,6] name="px" value=-0.5 name[4,6] value[1,4]
```

## prints {"mode":"copy"}: code

```
0-.5px
```
