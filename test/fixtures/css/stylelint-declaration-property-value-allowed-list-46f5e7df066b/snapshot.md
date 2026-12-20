## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] ident[6,16] colon[16,17] whitespace[17,18] ident[18,21] semicolon[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[4,24]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    declarations: Declaration[6,21] name="whitespace" name[6,16] value[18,21]
      value: Ident[18,21] value="pre"
```

## prints {"mode":"beautify"}: code

```
div {
  whitespace: pre;
}

```

## prints {"mode":"minify"}: code

```
div{whitespace:pre}
```

## prints {"mode":"copy"}: code

```
div { whitespace: pre; }
```
