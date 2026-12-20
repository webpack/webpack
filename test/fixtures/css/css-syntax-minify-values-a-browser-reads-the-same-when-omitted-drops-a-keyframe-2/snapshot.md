## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,19] colon[19,20] number[20,21]integer semicolon[21,22] ident[22,25] colon[25,26] number[26,27]integer right-curly-bracket[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: AtRule[0,29] name="keyframes" name[1,10] block[12,29]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,28] block[15,28]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations[0]: Declaration[16,21] name="--l" name[16,19] value[20,21]
        value: Number[20,21] value=1 integer value[20,21]
      declarations[1]: Declaration[22,27] name="--l" name[22,25] value[26,27]
        value: Number[26,27] value=2 integer value[26,27]
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    --l: 1;
    --l: 2;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{0%{--l:2}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{0%{--l:1;--l:2}}
```
