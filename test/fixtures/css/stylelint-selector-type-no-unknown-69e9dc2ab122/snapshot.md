## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] percentage[19,23|19,22]number whitespace[23,24] left-curly-bracket[24,25] right-curly-bracket[25,26] whitespace[26,27] percentage[27,32|27,31]number whitespace[32,33] left-curly-bracket[33,34] right-curly-bracket[34,35] whitespace[35,36] percentage[36,40|36,39]integer whitespace[40,41] left-curly-bracket[41,42] right-curly-bracket[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: AtRule[0,45] name="media" name[1,6] block[17,45]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,16] value="keyframes"
    prelude[2]: Whitespace[16,17] value=" "
    rules[0]: QualifiedRule[19,26] block[24,26]
      prelude[0]: Percentage[19,23] value=0 value[19,22]
      prelude[1]: Whitespace[23,24] value=" "
    rules[1]: QualifiedRule[27,35] block[33,35]
      prelude[0]: Percentage[27,32] value=49.1 value[27,31]
      prelude[1]: Whitespace[32,33] value=" "
    rules[2]: QualifiedRule[36,43] block[41,43]
      prelude[0]: Percentage[36,40] value=100 integer value[36,39]
      prelude[1]: Whitespace[40,41] value=" "
```

## prints {"mode":"beautify"}: code

```
@media keyframes {
  0.0% {
  }
  49.1% {
  }
  100% {
  }
}

```

## prints {"mode":"copy"}: code

```
@media keyframes { 0.0% {} 49.1% {} 100% {} }
```
