## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,19] colon[19,20] number[20,21]integer right-curly-bracket[21,22] percentage[22,25|22,24]integer left-curly-bracket[25,26] ident[26,29] colon[29,30] number[30,31]integer right-curly-bracket[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: AtRule[0,33] name="keyframes" name[1,10] block[12,33]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules[0]: QualifiedRule[13,22] block[15,22]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations: Declaration[16,21] name="top" name[16,19] value[20,21]
        value: Number[20,21] value=0 integer value[20,21]
    rules[1]: QualifiedRule[22,32] block[25,32]
      prelude: Percentage[22,25] value=50 integer value[22,24]
      declarations: Declaration[26,31] name="top" name[26,29] value[30,31]
        value: Number[30,31] value=0 integer value[30,31]
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    top: 0;
  }
  50% {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{0%,50%{top:0}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{0%{top:0}50%{top:0}}
```
