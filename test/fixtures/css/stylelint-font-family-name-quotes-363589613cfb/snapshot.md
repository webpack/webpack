## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] ident[17,22] comma[22,23] whitespace[23,24] comment[24,33|26,31|24,26]/* whitespace[33,34] ident[34,39] semicolon[39,40] whitespace[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,39] name="font-family" name[4,15] value[17,39]
      value[0]: Ident[17,22] value="Arial"
      value[1]: Comma[22,23] value=","
      value[2]: Whitespace[23,24] value=" "
      value[3]: Whitespace[33,34] value=" "
      value[4]: Ident[34,39] value="serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: Arial, /* foo */ serif;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:Arial,serif}
```

## prints {"mode":"copy"}: code

```
a { font-family: Arial, /* foo */ serif; }
```
