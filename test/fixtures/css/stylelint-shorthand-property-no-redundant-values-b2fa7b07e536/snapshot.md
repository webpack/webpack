## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,16] colon[16,17] whitespace[17,18] ident[18,29] whitespace[29,30] ident[30,41] whitespace[41,42] ident[42,53] whitespace[53,54] ident[54,65] semicolon[65,66] whitespace[66,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules: QualifiedRule[0,68] block[2,68]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,65] name="border-color" name[4,16] value[18,65]
      value[0]: Ident[18,29] value="tRaNsPaReNt"
      value[1]: Whitespace[29,30] value=" "
      value[2]: Ident[30,41] value="TRANSPARENT"
      value[3]: Whitespace[41,42] value=" "
      value[4]: Ident[42,53] value="TRANSPARENT"
      value[5]: Whitespace[53,54] value=" "
      value[6]: Ident[54,65] value="transparent"
```

## prints {"mode":"beautify"}: code

```
a {
  border-color: transparent transparent transparent transparent;
}

```

## prints {"mode":"minify"}: code

```
a{border-color:#0000}
```

## prints {"mode":"copy"}: code

```
a { border-color: tRaNsPaReNt TRANSPARENT TRANSPARENT transparent; }
```
