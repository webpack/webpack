## tokenizes: tokens

```
ident[0,1] comma[1,2] whitespace[2,3] ident[3,4] whitespace[4,5] ident[5,6] comma[6,7] whitespace[7,8] ident[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
```

## parses: errors

```
error[9,9]:eof-in-qualified-rule
```

## parses {"entry":"parseACommaSeparatedListOfComponentValues"}: tree

```
[0]
  Ident[0,1] value="a"
[1]
  Whitespace[2,3] value=" "
  Ident[3,4] value="b"
  Whitespace[4,5] value=" "
  Ident[5,6] value="c"
[2]
  Whitespace[7,8] value=" "
  Ident[8,9] value="d"
```

## prints {"mode":"copy"}: code

```
a, b c, d
```
