## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] number[22,27]number semicolon[27,28] whitespace[28,29] ident[29,33] colon[33,34] whitespace[34,35] ident[35,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,27] name="font-size-adjust" name[4,20] value[22,27]
      value: Number[22,27] value=0.545 value[22,27]
    declarations[1]: Declaration[29,42] name="font" name[29,33] value[35,42]
      value: Ident[35,42] value="Verdana"
```

## prints {"mode":"beautify"}: code

```
a {
  font-size-adjust: 0.545;
  font: Verdana;
}

```

## prints {"mode":"minify"}: code

```
a{font-size-adjust:.545;font:Verdana}
```

## prints {"mode":"copy"}: code

```
a { font-size-adjust: 0.545; font: Verdana; }
```
