## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] ident[6,16] colon[16,17] whitespace[17,18] ident[18,24] semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[4,27]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    declarations: Declaration[6,24] name="whitespace" name[6,16] value[18,24]
      value: Ident[18,24] value="nowrap"
```

## prints {"mode":"beautify"}: code

```
div {
  whitespace: nowrap;
}

```

## prints {"mode":"minify"}: code

```
div{whitespace:nowrap}
```

## prints {"mode":"copy"}: code

```
div { whitespace: nowrap; }
```
