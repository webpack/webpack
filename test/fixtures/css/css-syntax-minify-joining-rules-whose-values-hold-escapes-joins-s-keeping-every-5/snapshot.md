## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,12] colon[12,13] ident[13,17] semicolon[17,18] ident[18,23] colon[23,24] ident[24,27] right-curly-bracket[27,28] delim[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,34] colon[34,35] number[35,36]integer right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules[0]: QualifiedRule[0,28] block[2,28]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,17] name="grid-area" name[3,12] value[13,17]
      value: Ident[13,17] value="a;b"
    declarations[1]: Declaration[18,27] name="color" name[18,23] value[24,27]
      value: Ident[24,27] value="red"
  rules[1]: QualifiedRule[28,37] block[30,37]
    prelude[0]: Delim[28,29] value="."
    prelude[1]: Ident[29,30] value="a"
    declarations: Declaration[31,36] name="top" name[31,34] value[35,36]
      value: Number[35,36] value=0 integer value[35,36]
```

## prints {"mode":"beautify"}: code

```
.a {
  grid-area: a\;b;
  color: red;
}
.a {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
.a{color:red;grid-area:a\;b;top:0}
```

## prints {"mode":"minify","transforms":{"reorderDeclarations":false}}: code

```
.a{grid-area:a\;b;color:red;top:0}
```

## prints {"mode":"minify","transforms":{"reorderDeclarations":true}}: code

```
.a{color:red;grid-area:a\;b;top:0}
```

## prints {"mode":"copy"}: code

```
.a{grid-area:a\;b;color:red}.a{top:0}
```
