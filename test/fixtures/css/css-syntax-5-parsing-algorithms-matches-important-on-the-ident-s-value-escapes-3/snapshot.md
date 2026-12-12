## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,3] whitespace[3,4] delim[4,5] error[14,15]:eof-in-escape ident[5,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
```

## parses: errors

```
error[14,15]:eof-in-escape error[15,15]:eof-in-qualified-rule
```

## parses {"entry":"parseADeclaration"}: tree

```
Declaration[0,15] name="a" name[0,1] value[2,15]
  value[0]: Ident[2,3] value="b"
  value[1]: Whitespace[3,4] value=" "
  value[2]: Delim[4,5] value="!"
  value[3]: Ident[5,15] value="important�"
```

## parses {"entry":"parseADeclaration"}: errors

```
error[14,15]:eof-in-escape
```

## prints {"mode":"copy"}: code

```
a:b !important\
```
