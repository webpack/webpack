## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,19] colon[19,20] number[20,21]integer semicolon[21,22] ident[22,25] colon[25,26] number[26,27]integer delim[27,28] ident[28,37] right-curly-bracket[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: AtRule[0,39] name="keyframes" name[1,10] block[12,39]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,38] block[15,38]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations[0]: Declaration[16,21] name="--l" name[16,19] value[20,21]
        value: Number[20,21] value=1 integer value[20,21]
      declarations[1]: Declaration[22,37] name="--l" important name[22,25] value[26,27]
        value: Number[26,27] value=2 integer value[26,27]
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    --l: 1;
    --l: 2 !important;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{0%{--l:1;--l:2!important}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{0%{--l:1;--l:2!important}}
```
