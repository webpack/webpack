## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] right-curly-bracket[5,6] ident[6,7] left-square-bracket[7,8] ident[8,12] delim[12,13] string[13,19|14,18] right-square-bracket[19,20] left-curly-bracket[20,21] ident[21,22] colon[22,23] ident[23,25] left-curly-bracket[25,26] ident[26,27] colon[27,28] ident[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules[0]: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="b" name[2,3] value[4,5]
      value: Ident[4,5] value="c"
  rules[1]: QualifiedRule[6,30] block[20,30]
    prelude[0]: Ident[6,7] value="a"
    prelude[1]: SimpleBlock[7,20] value="["
      value[0]: Ident[8,12] value="href"
      value[1]: Delim[12,13] value="="
      value[2]: String[13,19] value="ab\\" value[14,18]
    rules: QualifiedRule[21,30] block[25,30]
      prelude[0]: Ident[21,22] value="b"
      prelude[1]: Colon[22,23] value=":"
      prelude[2]: Ident[23,25] value="ca"
      declarations: Declaration[26,29] name="b" name[26,27] value[28,29]
        value: Ident[28,29] value="c"
```

## prints {"mode":"beautify"}: code

```
a {
  b: c;
}
a[href="ab\\"] {
  b:ca {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
a{b:c}a[href="ab\\"]{b:ca{b:c}}
```

## prints {"environment":{"browsers":["safari 15"]},"mode":"minify"}: code

```
a{b:c}a[href="ab\\"] b:ca{b:c}
```

## prints {"mode":"copy"}: code

```
a{b:c}a[href="ab\\"]{b:ca{b:c}
```
