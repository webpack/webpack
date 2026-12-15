## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] percentage[17,19|17,18]integer whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] whitespace[22,23] percentage[23,26|23,25]integer whitespace[26,27] left-curly-bracket[27,28] right-curly-bracket[28,29] whitespace[29,30] percentage[30,34|30,33]integer whitespace[34,35] left-curly-bracket[35,36] right-curly-bracket[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: AtRule[0,39] name="keyframes" name[1,10] block[15,39]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
    rules[0]: QualifiedRule[17,22] block[20,22]
      prelude[0]: Percentage[17,19] value=0 integer value[17,18]
      prelude[1]: Whitespace[19,20] value=" "
    rules[1]: QualifiedRule[23,29] block[27,29]
      prelude[0]: Percentage[23,26] value=50 integer value[23,25]
      prelude[1]: Whitespace[26,27] value=" "
    rules[2]: QualifiedRule[30,37] block[35,37]
      prelude[0]: Percentage[30,34] value=100 integer value[30,33]
      prelude[1]: Whitespace[34,35] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
  0% {
  }
  50% {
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
@keyframes foo { 0% {} 50% {} 100% {} }
```
