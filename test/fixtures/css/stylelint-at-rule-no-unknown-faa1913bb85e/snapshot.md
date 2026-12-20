## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] comma[13,14] whitespace[14,15] ident[15,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] ident[23,27] whitespace[27,28] left-curly-bracket[28,29] whitespace[29,30] ident[30,41] colon[41,42] whitespace[42,43] number[43,46]number whitespace[46,47] right-curly-bracket[47,48] whitespace[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: AtRule[0,50] name="media" name[1,6] block[21,50]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Comma[13,14] value=","
    prelude[3]: Whitespace[14,15] value=" "
    prelude[4]: Ident[15,20] value="print"
    prelude[5]: Whitespace[20,21] value=" "
    rules: QualifiedRule[23,48] block[28,48]
      prelude[0]: Ident[23,27] value="body"
      prelude[1]: Whitespace[27,28] value=" "
      declarations: Declaration[30,47] name="line-height" name[30,41] value[43,46]
        value: Number[43,46] value=1.2 value[43,46]
```

## prints {"mode":"beautify"}: code

```
@media screen, print {
  body {
    line-height: 1.2;
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen,print{body{line-height:1.2}}
```

## prints {"mode":"copy"}: code

```
@media screen, print { body { line-height: 1.2 } }
```
