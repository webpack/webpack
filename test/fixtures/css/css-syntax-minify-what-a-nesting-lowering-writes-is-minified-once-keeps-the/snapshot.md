## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] ident[3,4] left-curly-bracket[4,5] ident[5,6] colon[6,7] ident[7,8] right-curly-bracket[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,13] colon[13,14] ident[14,15] right-curly-bracket[15,16] right-curly-bracket[16,17] at-keyword[17,27|18,27] whitespace[27,28] url[28,34|32,33] semicolon[34,35] ident[35,36] whitespace[36,37] delim[37,38] ident[38,39] left-curly-bracket[39,40] ident[40,41] colon[41,42] ident[42,43] right-curly-bracket[43,44] ident[44,45] whitespace[45,46] delim[46,47] ident[47,48] left-curly-bracket[48,49] ident[49,50] colon[50,51] ident[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules[0]: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    rules[0]: QualifiedRule[2,9] block[4,9]
      prelude[0]: Delim[2,3] value="."
      prelude[1]: Ident[3,4] value="b"
      declarations: Declaration[5,8] name="x" name[5,6] value[7,8]
        value: Ident[7,8] value="y"
    rules[1]: QualifiedRule[9,16] block[11,16]
      prelude[0]: Delim[9,10] value="."
      prelude[1]: Ident[10,11] value="c"
      declarations: Declaration[12,15] name="z" name[12,13] value[14,15]
        value: Ident[14,15] value="w"
  rules[1]: AtRule[17,34] name="namespace" name[18,27]
    prelude[0]: Whitespace[27,28] value=" "
    prelude[1]: Url[28,34] value="x" value[32,33]
  rules[2]: QualifiedRule[35,44] block[39,44]
    prelude[0]: Ident[35,36] value="a"
    prelude[1]: Whitespace[36,37] value=" "
    prelude[2]: Delim[37,38] value="."
    prelude[3]: Ident[38,39] value="b"
    declarations: Declaration[40,43] name="x" name[40,41] value[42,43]
      value: Ident[42,43] value="y"
  rules[3]: QualifiedRule[44,53] block[48,53]
    prelude[0]: Ident[44,45] value="a"
    prelude[1]: Whitespace[45,46] value=" "
    prelude[2]: Delim[46,47] value="."
    prelude[3]: Ident[47,48] value="c"
    declarations: Declaration[49,52] name="z" name[49,50] value[51,52]
      value: Ident[51,52] value="w"
```

## prints {"mode":"beautify"}: code

```
a {
  .b {
    x: y;
  }
  .c {
    z: w;
  }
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
a{.b{x:y}.c{z:w}}@namespace url(x);a .b{x:y}a .c{z:w}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a .b{x:y}@namespace url(x);a .b{x:y}a .c{z:w}
```

## prints {"mode":"copy"}: code

```
a{.b{x:y}.c{z:w}}@namespace url(x);a .b{x:y}a .c{z:w}
```
