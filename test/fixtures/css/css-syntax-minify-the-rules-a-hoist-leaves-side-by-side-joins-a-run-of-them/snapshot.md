## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] ident[3,4] left-curly-bracket[4,5] ident[5,8] colon[8,9] number[9,10]integer right-curly-bracket[10,11] delim[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,17] colon[17,18] number[18,19]integer right-curly-bracket[19,20] delim[20,21] ident[21,22] left-curly-bracket[22,23] ident[23,26] colon[26,27] number[27,28]integer right-curly-bracket[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    rules[0]: QualifiedRule[2,11] block[4,11]
      prelude[0]: Delim[2,3] value="."
      prelude[1]: Ident[3,4] value="d"
      declarations: Declaration[5,10] name="top" name[5,8] value[9,10]
        value: Number[9,10] value=0 integer value[9,10]
    rules[1]: QualifiedRule[11,20] block[13,20]
      prelude[0]: Delim[11,12] value="."
      prelude[1]: Ident[12,13] value="c"
      declarations: Declaration[14,19] name="top" name[14,17] value[18,19]
        value: Number[18,19] value=0 integer value[18,19]
    rules[2]: QualifiedRule[20,29] block[22,29]
      prelude[0]: Delim[20,21] value="."
      prelude[1]: Ident[21,22] value="b"
      declarations: Declaration[23,28] name="top" name[23,26] value[27,28]
        value: Number[27,28] value=0 integer value[27,28]
```

## prints {"mode":"beautify"}: code

```
a {
  .d {
    top: 0;
  }
  .c {
    top: 0;
  }
  .b {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
a{.b,.c,.d{top:0}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a .b,a .c,a .d{top:0}
```

## prints {"mode":"copy"}: code

```
a{.d{top:0}.c{top:0}.b{top:0}}
```
