## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,3] end=3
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
undefined
```

## parses {"entry":"parseAListOfComponentValues"}: tree

```
Ident[0,1] value="a"
Whitespace[1,2] value=" "
Ident[2,3] value="b"
```

## prints {"mode":"copy"}: code

```
a b
```
