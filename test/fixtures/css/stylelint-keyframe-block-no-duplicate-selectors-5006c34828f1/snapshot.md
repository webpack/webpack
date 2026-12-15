## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] percentage[17,19|17,18]integer whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] whitespace[22,23] percentage[23,25|23,24]integer whitespace[25,26] left-curly-bracket[26,27] right-curly-bracket[27,28] whitespace[28,29] percentage[29,33|29,32]integer whitespace[33,34] left-curly-bracket[34,35] right-curly-bracket[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: AtRule[0,38] name="keyframes" name[1,10] block[15,38]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
    rules[0]: QualifiedRule[17,22] block[20,22]
      prelude[0]: Percentage[17,19] value=0 integer value[17,18]
      prelude[1]: Whitespace[19,20] value=" "
    rules[1]: QualifiedRule[23,28] block[26,28]
      prelude[0]: Percentage[23,25] value=0 integer value[23,24]
      prelude[1]: Whitespace[25,26] value=" "
    rules[2]: QualifiedRule[29,36] block[34,36]
      prelude[0]: Percentage[29,33] value=100 integer value[29,32]
      prelude[1]: Whitespace[33,34] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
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
@keyframes foo{}
```

## prints {"mode":"copy"}: code

```
@keyframes foo { 0% {} 0% {} 100% {} }
```
