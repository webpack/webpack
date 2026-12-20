## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,3] whitespace[3,4] ident[4,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
```

## parses: errors

```
error[13,13]:eof-in-qualified-rule
```

## parses {"entry":"parseADeclaration"}: tree

```
Declaration[0,13] name="a" name[0,1] value[2,13]
  value[0]: Ident[2,3] value="b"
  value[1]: Whitespace[3,4] value=" "
  value[2]: Ident[4,13] value="important"
```

## prints {"mode":"copy"}: code

```
a:b important
```
