## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] dimension[7,10|7,8|8,10]integer semicolon[10,11] delim[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,17] colon[17,18] number[18,19]integer right-curly-bracket[19,20] delim[20,21] ident[21,22] left-curly-bracket[22,23] ident[23,26] colon[26,27] number[27,28]integer right-curly-bracket[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="left" name[2,6] value[7,10]
      value: Dimension[7,10] name="px" value=1 integer name[8,10] value[7,8]
    rules[0]: QualifiedRule[11,20] block[13,20]
      prelude[0]: Delim[11,12] value="."
      prelude[1]: Ident[12,13] value="x"
      declarations: Declaration[14,19] name="top" name[14,17] value[18,19]
        value: Number[18,19] value=0 integer value[18,19]
    rules[1]: QualifiedRule[20,29] block[22,29]
      prelude[0]: Delim[20,21] value="."
      prelude[1]: Ident[21,22] value="y"
      declarations: Declaration[23,28] name="top" name[23,26] value[27,28]
        value: Number[27,28] value=0 integer value[27,28]
```

## prints {"mode":"beautify"}: code

```
a {
  left: 1px;
  .x {
    top: 0;
  }
  .y {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
a{left:1px;.x,.y{top:0}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{left:1px}a .x,a .y{top:0}
```

## prints {"mode":"copy"}: code

```
a{left:1px;.x{top:0}.y{top:0}}
```
