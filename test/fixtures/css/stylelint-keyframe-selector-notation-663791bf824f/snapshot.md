## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] percentage[17,19|17,18]integer whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] whitespace[22,23] percentage[23,26|23,25]integer comma[26,27] percentage[27,30|27,29]integer whitespace[30,31] left-curly-bracket[31,32] right-curly-bracket[32,33] whitespace[33,34] percentage[34,38|34,37]integer whitespace[38,39] left-curly-bracket[39,40] right-curly-bracket[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: AtRule[0,43] name="keyframes" name[1,10] block[15,43]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
    rules[0]: QualifiedRule[17,22] block[20,22]
      prelude[0]: Percentage[17,19] value=0 integer value[17,18]
      prelude[1]: Whitespace[19,20] value=" "
    rules[1]: QualifiedRule[23,33] block[31,33]
      prelude[0]: Percentage[23,26] value=20 integer value[23,25]
      prelude[1]: Comma[26,27] value=","
      prelude[2]: Percentage[27,30] value=80 integer value[27,29]
      prelude[3]: Whitespace[30,31] value=" "
    rules[2]: QualifiedRule[34,41] block[39,41]
      prelude[0]: Percentage[34,38] value=100 integer value[34,37]
      prelude[1]: Whitespace[38,39] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
  0% {
  }
  20%,
  80% {
  }
  100% {
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes foo{}
```

## prints {"mode":"copy"}: code

```
@keyframes foo { 0% {} 20%,80% {} 100% {} }
```
