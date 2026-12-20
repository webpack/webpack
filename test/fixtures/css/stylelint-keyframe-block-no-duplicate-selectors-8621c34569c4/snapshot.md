## tokenizes: tokens

```
at-keyword[0,15|1,15] whitespace[15,16] ident[16,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] percentage[22,24|22,23]integer whitespace[24,25] left-curly-bracket[25,26] right-curly-bracket[26,27] whitespace[27,28] percentage[28,30|28,29]integer whitespace[30,31] left-curly-bracket[31,32] right-curly-bracket[32,33] whitespace[33,34] percentage[34,38|34,37]integer whitespace[38,39] left-curly-bracket[39,40] right-curly-bracket[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: AtRule[0,43] name="-moz-keyframes" name[1,15] block[20,43]
    prelude[0]: Whitespace[15,16] value=" "
    prelude[1]: Ident[16,19] value="foo"
    prelude[2]: Whitespace[19,20] value=" "
    rules[0]: QualifiedRule[22,27] block[25,27]
      prelude[0]: Percentage[22,24] value=0 integer value[22,23]
      prelude[1]: Whitespace[24,25] value=" "
    rules[1]: QualifiedRule[28,33] block[31,33]
      prelude[0]: Percentage[28,30] value=0 integer value[28,29]
      prelude[1]: Whitespace[30,31] value=" "
    rules[2]: QualifiedRule[34,41] block[39,41]
      prelude[0]: Percentage[34,38] value=100 integer value[34,37]
      prelude[1]: Whitespace[38,39] value=" "
```

## prints {"mode":"beautify"}: code

```
@-moz-keyframes foo {
  0% {
  }
  0% {
  }
  100% {
  }
}

```

## prints {"mode":"minify"}: code

```
@-moz-keyframes foo{}
```

## prints {"mode":"copy"}: code

```
@-moz-keyframes foo { 0% {} 0% {} 100% {} }
```
