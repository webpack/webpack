## tokenizes: tokens

```
number[0,2]integer delim[2,3] ident[3,6] end=6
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
Dimension[0,6] name="�red" value=12 integer name[2,6] value[0,2]
```

## prints {"mode":"copy"}: code

```
"12\u0000red"
```
