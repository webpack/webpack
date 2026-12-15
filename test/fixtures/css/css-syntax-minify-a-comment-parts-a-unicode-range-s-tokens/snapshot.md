## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,16] colon[16,17] ident[17,18] number[18,20]integer delim[20,21] comment[21,25|23,23|21,23]/* delim[25,26] ident[26,27] right-curly-bracket[27,28] delim[28,29] ident[29,33] left-curly-bracket[33,34] ident[34,37] colon[37,38] number[38,39]integer right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules[0]: QualifiedRule[0,28] block[2,28]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,27] name="unicode-range" name[3,16] value[17,27]
      value[0]: Ident[17,18] value="U"
      value[1]: Number[18,20] value=0 integer value[18,20]
      value[2]: Delim[20,21] value="/"
      value[3]: Delim[25,26] value="*"
      value[4]: Ident[26,27] value="x"
  rules[1]: QualifiedRule[28,40] block[33,40]
    prelude[0]: Delim[28,29] value="."
    prelude[1]: Ident[29,33] value="next"
    declarations: Declaration[34,39] name="top" name[34,37] value[38,39]
      value: Number[38,39] value=0 integer value[38,39]
```

## prints {"mode":"beautify"}: code

```
.a {
  unicode-range: U+0//**/*x;
}
/**/.next {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
.a{unicode-range:U+0//**/*x}.next{top:0}
```

## prints {"mode":"copy"}: code

```
.a{unicode-range:U+0//**/*x}.next{top:0}
```
