## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,16|13,15]integer comma[16,17] percentage[17,19|17,18]integer left-curly-bracket[19,20] ident[20,23] colon[23,24] number[24,25]integer right-curly-bracket[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: AtRule[0,27] name="keyframes" name[1,10] block[12,27]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,26] block[19,26]
      prelude[0]: Percentage[13,16] value=50 integer value[13,15]
      prelude[1]: Comma[16,17] value=","
      prelude[2]: Percentage[17,19] value=0 integer value[17,18]
      declarations: Declaration[20,25] name="top" name[20,23] value[24,25]
        value: Number[24,25] value=0 integer value[24,25]
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  50%,
  0% {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{50%,0%{top:0}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{50%,0%{top:0}}
```
