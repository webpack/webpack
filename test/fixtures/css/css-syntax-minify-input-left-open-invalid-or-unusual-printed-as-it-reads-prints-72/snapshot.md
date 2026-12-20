## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] number[4,5]integer right-curly-bracket[5,6] ident[6,7] left-curly-bracket[7,8] ident[8,9] colon[9,10] number[10,11]integer right-curly-bracket[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,21] colon[21,22] string[22,25|23,24] right-curly-bracket[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,29] colon[29,30] number[30,31]integer right-curly-bracket[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,35] colon[35,36] number[36,37]integer right-curly-bracket[37,38] ident[38,39] left-curly-bracket[39,40] ident[40,47] colon[47,48] string[48,51|49,50] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules[0]: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="x" name[2,3] value[4,5]
      value: Number[4,5] value=1 integer value[4,5]
  rules[1]: QualifiedRule[6,12] block[7,12]
    prelude: Ident[6,7] value="b"
    declarations: Declaration[8,11] name="x" name[8,9] value[10,11]
      value: Number[10,11] value=1 integer value[10,11]
  rules[2]: QualifiedRule[12,26] block[13,26]
    prelude: Ident[12,13] value="a"
    declarations: Declaration[14,25] name="content" name[14,21] value[22,25]
      value: String[22,25] value="x" value[23,24]
  rules[3]: QualifiedRule[26,32] block[27,32]
    prelude: Ident[26,27] value="a"
    declarations: Declaration[28,31] name="x" name[28,29] value[30,31]
      value: Number[30,31] value=1 integer value[30,31]
  rules[4]: QualifiedRule[32,38] block[33,38]
    prelude: Ident[32,33] value="b"
    declarations: Declaration[34,37] name="x" name[34,35] value[36,37]
      value: Number[36,37] value=1 integer value[36,37]
  rules[5]: QualifiedRule[38,52] block[39,52]
    prelude: Ident[38,39] value="a"
    declarations: Declaration[40,51] name="content" name[40,47] value[48,51]
      value: String[48,51] value="x" value[49,50]
```

## prints {"mode":"beautify"}: code

```
a {
  x: 1;
}
b {
  x: 1;
}
a {
  content: "x";
}
a {
  x: 1;
}
b {
  x: 1;
}
a {
  content: "x";
}

```

## prints {"mode":"minify"}: code

```
a,b{x:1}a{content:"x"}
```

## prints {"environment":{"browsers":["opera 12"]},"mode":"minify"}: code

```
a,b{x:1}a{content:"x"}
```

## prints {"mode":"copy"}: code

```
a{x:1}b{x:1}a{content:"x"}a{x:1}b{x:1}a{content:"x"}
```
