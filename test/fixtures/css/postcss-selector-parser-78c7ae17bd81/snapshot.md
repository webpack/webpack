## tokenizes: tokens

```
colon[0,1] ident[1,7] colon[7,8] ident[8,13] colon[13,14] ident[14,26] colon[26,27] ident[27,37] left-curly-bracket[37,38] ident[38,43] colon[43,44] ident[44,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[37,48]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,7] value="before"
    prelude[2]: Colon[7,8] value=":"
    prelude[3]: Ident[8,13] value="after"
    prelude[4]: Colon[13,14] value=":"
    prelude[5]: Ident[14,26] value="first-letter"
    prelude[6]: Colon[26,27] value=":"
    prelude[7]: Ident[27,37] value="first-line"
    declarations: Declaration[38,47] name="color" name[38,43] value[44,47]
      value: Ident[44,47] value="red"
```

## prints {"mode":"beautify"}: code

```
:before:after:first-letter:first-line {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:before:after:first-letter:first-line{color:red}
```

## prints {"mode":"copy"}: code

```
:before:after:first-letter:first-line{color:red}
```
