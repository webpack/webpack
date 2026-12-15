## tokenizes: tokens

```
at-keyword[0,10|1,10] left-curly-bracket[10,11] ident[11,24] colon[24,25] ident[25,26] number[26,28]integer delim[28,29] comment[29,33|31,31|29,31]/* delim[33,34] ident[34,35] right-curly-bracket[35,36] delim[36,37] ident[37,41] left-curly-bracket[41,42] ident[42,45] colon[45,46] number[46,47]integer right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules[0]: AtRule[0,36] name="font-face" name[1,10] block[10,36]
    declarations: Declaration[11,35] name="unicode-range" name[11,24] value[25,35]
      value[0]: Ident[25,26] value="U"
      value[1]: Number[26,28] value=0 integer value[26,28]
      value[2]: Delim[28,29] value="/"
      value[3]: Delim[33,34] value="*"
      value[4]: Ident[34,35] value="x"
  rules[1]: QualifiedRule[36,48] block[41,48]
    prelude[0]: Delim[36,37] value="."
    prelude[1]: Ident[37,41] value="next"
    declarations: Declaration[42,47] name="top" name[42,45] value[46,47]
      value: Number[46,47] value=0 integer value[46,47]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  unicode-range: U+0//**/*x;
}
/**/.next {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
@font-face{unicode-range:U+0//**/*x}.next{top:0}
```

## prints {"mode":"copy"}: code

```
@font-face{unicode-range:U+0//**/*x}.next{top:0}
```
