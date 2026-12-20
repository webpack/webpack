## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] ident[16,21] semicolon[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[2,24]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,21] name="text-align" name[4,14] value[16,21]
      value: Ident[16,21] value="right"
```

## prints {"mode":"beautify"}: code

```
a {
  text-align: right;
}

```

## prints {"mode":"minify"}: code

```
a{text-align:right}
```

## prints {"mode":"copy"}: code

```
a { text-align: right; }
```
