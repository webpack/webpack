## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,19] colon[19,20] number[20,21]integer right-curly-bracket[21,22] right-curly-bracket[22,23] at-keyword[23,33|24,33] whitespace[33,34] ident[34,35] left-curly-bracket[35,36] percentage[36,39|36,38]integer left-curly-bracket[39,40] ident[40,43] colon[43,44] dimension[44,47|44,45|45,47]integer right-curly-bracket[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules[0]: AtRule[0,23] name="keyframes" name[1,10] block[12,23]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,22] block[15,22]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations: Declaration[16,21] name="top" name[16,19] value[20,21]
        value: Number[20,21] value=0 integer value[20,21]
  rules[1]: AtRule[23,49] name="keyframes" name[24,33] block[35,49]
    prelude[0]: Whitespace[33,34] value=" "
    prelude[1]: Ident[34,35] value="k"
    rules: QualifiedRule[36,48] block[39,48]
      prelude: Percentage[36,39] value=50 integer value[36,38]
      declarations: Declaration[40,47] name="top" name[40,43] value[44,47]
        value: Dimension[44,47] name="px" value=1 integer name[45,47] value[44,45]
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    top: 0;
  }
}
@keyframes k {
  50% {
    top: 1px;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{0%{top:0}}@keyframes k{50%{top:1px}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{0%{top:0}}@keyframes k{50%{top:1px}}
```
