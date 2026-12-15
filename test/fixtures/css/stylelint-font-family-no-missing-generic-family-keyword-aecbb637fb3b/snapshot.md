## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] ident[17,26] whitespace[26,27] ident[27,31] comma[31,32] whitespace[32,33] ident[33,43] comma[43,44] whitespace[44,45] ident[45,50] whitespace[50,51] ident[51,56] whitespace[56,57] ident[57,62] semicolon[62,63] whitespace[63,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules: QualifiedRule[0,65] block[2,65]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,62] name="font-family" name[4,15] value[17,62]
      value[0]: Ident[17,26] value="Helvetica"
      value[1]: Whitespace[26,27] value=" "
      value[2]: Ident[27,31] value="Neue"
      value[3]: Comma[31,32] value=","
      value[4]: Whitespace[32,33] value=" "
      value[5]: Ident[33,43] value="sans-serif"
      value[6]: Comma[43,44] value=","
      value[7]: Whitespace[44,45] value=" "
      value[8]: Ident[45,50] value="Apple"
      value[9]: Whitespace[50,51] value=" "
      value[10]: Ident[51,56] value="Color"
      value[11]: Whitespace[56,57] value=" "
      value[12]: Ident[57,62] value="Emoji"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family:
    Helvetica Neue,
    sans-serif,
    Apple Color Emoji;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:Helvetica Neue,sans-serif,Apple Color Emoji}
```

## prints {"mode":"copy"}: code

```
a { font-family: Helvetica Neue, sans-serif, Apple Color Emoji; }
```
