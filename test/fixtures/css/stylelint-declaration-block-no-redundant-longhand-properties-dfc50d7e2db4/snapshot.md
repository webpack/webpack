## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] ident[6,21] colon[21,22] whitespace[22,23] ident[23,29] semicolon[29,30] whitespace[30,31] ident[31,44] colon[44,45] whitespace[45,46] ident[46,49] semicolon[49,50] whitespace[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[4,52]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    declarations[0]: Declaration[6,29] name="justify-content" name[6,21] value[23,29]
      value: Ident[23,29] value="center"
    declarations[1]: Declaration[31,49] name="align-content" name[31,44] value[46,49]
      value: Ident[46,49] value="end"
```

## prints {"mode":"beautify"}: code

```
div {
  justify-content: center;
  align-content: end;
}

```

## prints {"mode":"minify"}: code

```
div{place-content:end center}
```

## prints {"mode":"copy"}: code

```
div { justify-content: center; align-content: end; }
```
