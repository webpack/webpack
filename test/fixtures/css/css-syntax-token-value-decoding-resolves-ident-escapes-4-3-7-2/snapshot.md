## tokenizes: tokens

```
ident[0,4] whitespace[4,5] ident[5,6] end=6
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
Ident[0,4] value="a:b"
Whitespace[4,5] value=" "
Ident[5,6] value="c"
```

## prints {"mode":"copy"}: code

```
a\:b c
```
