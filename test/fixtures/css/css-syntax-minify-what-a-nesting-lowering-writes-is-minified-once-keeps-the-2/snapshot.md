## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] right-curly-bracket[2,3] at-keyword[3,13|4,13] whitespace[13,14] url[14,20|18,19] semicolon[20,21] ident[21,22] whitespace[22,23] delim[23,24] ident[24,25] left-curly-bracket[25,26] ident[26,27] colon[27,28] ident[28,29] right-curly-bracket[29,30] ident[30,31] whitespace[31,32] delim[32,33] ident[33,34] left-curly-bracket[34,35] ident[35,36] colon[36,37] ident[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules[0]: QualifiedRule[0,3] block[1,3]
    prelude: Ident[0,1] value="a"
  rules[1]: AtRule[3,20] name="namespace" name[4,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Url[14,20] value="x" value[18,19]
  rules[2]: QualifiedRule[21,30] block[25,30]
    prelude[0]: Ident[21,22] value="a"
    prelude[1]: Whitespace[22,23] value=" "
    prelude[2]: Delim[23,24] value="."
    prelude[3]: Ident[24,25] value="b"
    declarations: Declaration[26,29] name="x" name[26,27] value[28,29]
      value: Ident[28,29] value="y"
  rules[3]: QualifiedRule[30,39] block[34,39]
    prelude[0]: Ident[30,31] value="a"
    prelude[1]: Whitespace[31,32] value=" "
    prelude[2]: Delim[32,33] value="."
    prelude[3]: Ident[33,34] value="c"
    declarations: Declaration[35,38] name="z" name[35,36] value[37,38]
      value: Ident[37,38] value="w"
```

## prints {"mode":"beautify"}: code

```
a {
}
@namespace url(x);
a .b {
  x: y;
}
a .c {
  z: w;
}

```

## prints {"mode":"minify"}: code

```
a{}@namespace url(x);a .b{x:y}a .c{z:w}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{}@namespace url(x);a .b{x:y}a .c{z:w}
```

## prints {"mode":"copy"}: code

```
a{}@namespace url(x);a .b{x:y}a .c{z:w}
```
