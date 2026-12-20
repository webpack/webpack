## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] semicolon[5,6] delim[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,10] colon[10,11] ident[11,12] right-curly-bracket[12,13] right-curly-bracket[13,14] at-keyword[14,24|15,24] whitespace[24,25] url[25,31|29,30] semicolon[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,35] colon[35,36] ident[36,37] right-curly-bracket[37,38] ident[38,39] whitespace[39,40] delim[40,41] ident[41,42] left-curly-bracket[42,43] ident[43,44] colon[44,45] ident[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules[0]: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="d" name[2,3] value[4,5]
      value: Ident[4,5] value="e"
    rules: QualifiedRule[6,13] block[8,13]
      prelude[0]: Delim[6,7] value="."
      prelude[1]: Ident[7,8] value="b"
      declarations: Declaration[9,12] name="x" name[9,10] value[11,12]
        value: Ident[11,12] value="y"
  rules[1]: AtRule[14,31] name="namespace" name[15,24]
    prelude[0]: Whitespace[24,25] value=" "
    prelude[1]: Url[25,31] value="x" value[29,30]
  rules[2]: QualifiedRule[32,38] block[33,38]
    prelude: Ident[32,33] value="a"
    declarations: Declaration[34,37] name="d" name[34,35] value[36,37]
      value: Ident[36,37] value="e"
  rules[3]: QualifiedRule[38,47] block[42,47]
    prelude[0]: Ident[38,39] value="a"
    prelude[1]: Whitespace[39,40] value=" "
    prelude[2]: Delim[40,41] value="."
    prelude[3]: Ident[41,42] value="b"
    declarations: Declaration[43,46] name="x" name[43,44] value[45,46]
      value: Ident[45,46] value="y"
```

## prints {"mode":"beautify"}: code

```
a {
  d: e;
  .b {
    x: y;
  }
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
a{d:e;.b{x:y}}@namespace url(x);a{d:e}a .b{x:y}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{d:e}@namespace url(x);a{d:e}a .b{x:y}
```

## prints {"mode":"copy"}: code

```
a{d:e;.b{x:y}}@namespace url(x);a{d:e}a .b{x:y}
```
