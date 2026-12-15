## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] right-curly-bracket[5,6] at-keyword[6,16|7,16] whitespace[16,17] url[17,23|21,22] semicolon[23,24] ident[24,25] left-curly-bracket[25,26] ident[26,27] colon[27,28] ident[28,29] right-curly-bracket[29,30] ident[30,31] whitespace[31,32] delim[32,33] ident[33,34] left-curly-bracket[34,35] ident[35,36] colon[36,37] ident[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules[0]: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="d" name[2,3] value[4,5]
      value: Ident[4,5] value="e"
  rules[1]: AtRule[6,23] name="namespace" name[7,16]
    prelude[0]: Whitespace[16,17] value=" "
    prelude[1]: Url[17,23] value="x" value[21,22]
  rules[2]: QualifiedRule[24,30] block[25,30]
    prelude: Ident[24,25] value="a"
    declarations: Declaration[26,29] name="d" name[26,27] value[28,29]
      value: Ident[28,29] value="e"
  rules[3]: QualifiedRule[30,39] block[34,39]
    prelude[0]: Ident[30,31] value="a"
    prelude[1]: Whitespace[31,32] value=" "
    prelude[2]: Delim[32,33] value="."
    prelude[3]: Ident[33,34] value="b"
    declarations: Declaration[35,38] name="x" name[35,36] value[37,38]
      value: Ident[37,38] value="y"
```

## prints {"mode":"beautify"}: code

```
a {
  d: e;
}
@namespace url(x);
a {
  d: e;
}
a .b {
  x: y;
}

```

## prints {"mode":"minify"}: code

```
a{d:e}@namespace url(x);a{d:e}a .b{x:y}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{d:e}@namespace url(x);a{d:e}a .b{x:y}
```

## prints {"mode":"copy"}: code

```
a{d:e}@namespace url(x);a{d:e}a .b{x:y}
```
