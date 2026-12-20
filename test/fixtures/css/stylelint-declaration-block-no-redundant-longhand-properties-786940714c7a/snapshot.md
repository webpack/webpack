## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] ident[6,27] colon[27,28] whitespace[28,29] ident[29,36] semicolon[36,37] whitespace[37,38] ident[38,59] colon[59,60] whitespace[60,61] ident[61,65] semicolon[65,66] whitespace[66,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules: QualifiedRule[0,68] block[4,68]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    declarations[0]: Declaration[6,36] name="overscroll-behavior-y" name[6,27] value[29,36]
      value: Ident[29,36] value="contain"
    declarations[1]: Declaration[38,65] name="overscroll-behavior-x" name[38,59] value[61,65]
      value: Ident[61,65] value="auto"
```

## prints {"mode":"beautify"}: code

```
div {
  overscroll-behavior-y: contain;
  overscroll-behavior-x: auto;
}

```

## prints {"mode":"minify"}: code

```
div{overscroll-behavior:auto contain}
```

## prints {"mode":"copy"}: code

```
div { overscroll-behavior-y: contain; overscroll-behavior-x: auto; }
```
