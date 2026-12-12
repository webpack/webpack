## tokenizes: tokens

```
ident[0,1] delim[1,2] ident[2,3] end=3
```

## parses: tree

```
Stylesheet[0,3]
```

## parses: errors

```
error[3,3]:eof-in-qualified-rule
```

## parses {"entry":"parseAListOfComponentValues"}: tree

```
Ident[0,3] value="a�b"
```

## prints {"mode":"copy"}: code

```
"a\u0000b"
```
