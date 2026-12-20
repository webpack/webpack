## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,12] colon[12,13] whitespace[13,14] ident[14,20] whitespace[20,21] ident[21,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="overflow" name[4,12] value[14,27]
      value[0]: Ident[14,20] value="scroll"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Ident[21,27] value="scroll"
```

## prints {"mode":"beautify"}: code

```
a {
  overflow: scroll scroll;
}

```

## prints {"mode":"minify"}: code

```
a{overflow:scroll}
```

## prints {"mode":"copy"}: code

```
a { overflow: scroll scroll; }
```
