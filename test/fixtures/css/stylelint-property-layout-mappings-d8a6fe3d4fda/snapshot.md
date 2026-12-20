## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,26] colon[26,27] whitespace[27,28] number[28,29]integer semicolon[29,30] whitespace[30,31] ident[31,41] colon[41,42] whitespace[42,43] ident[43,49] semicolon[49,50] whitespace[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[2,52]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,29] name="border-top-left-radius" name[4,26] value[28,29]
      value: Number[28,29] value=0 integer value[28,29]
    declarations[1]: Declaration[31,49] name="overflow-x" name[31,41] value[43,49]
      value: Ident[43,49] value="hidden"
```

## prints {"mode":"beautify"}: code

```
a {
  border-top-left-radius: 0;
  overflow-x: hidden;
}

```

## prints {"mode":"minify"}: code

```
a{border-top-left-radius:0;overflow-x:hidden}
```

## prints {"mode":"copy"}: code

```
a { border-top-left-radius: 0; overflow-x: hidden; }
```
