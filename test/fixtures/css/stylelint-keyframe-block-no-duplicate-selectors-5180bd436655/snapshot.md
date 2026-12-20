## tokenizes: tokens

```
at-keyword[0,18|1,18] whitespace[18,19] ident[19,22] whitespace[22,23] left-curly-bracket[23,24] whitespace[24,25] percentage[25,27|25,26]integer whitespace[27,28] left-curly-bracket[28,29] right-curly-bracket[29,30] whitespace[30,31] percentage[31,33|31,32]integer whitespace[33,34] left-curly-bracket[34,35] right-curly-bracket[35,36] whitespace[36,37] percentage[37,41|37,40]integer whitespace[41,42] left-curly-bracket[42,43] right-curly-bracket[43,44] whitespace[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: AtRule[0,46] name="-webkit-keyframes" name[1,18] block[23,46]
    prelude[0]: Whitespace[18,19] value=" "
    prelude[1]: Ident[19,22] value="foo"
    prelude[2]: Whitespace[22,23] value=" "
    rules[0]: QualifiedRule[25,30] block[28,30]
      prelude[0]: Percentage[25,27] value=0 integer value[25,26]
      prelude[1]: Whitespace[27,28] value=" "
    rules[1]: QualifiedRule[31,36] block[34,36]
      prelude[0]: Percentage[31,33] value=0 integer value[31,32]
      prelude[1]: Whitespace[33,34] value=" "
    rules[2]: QualifiedRule[37,44] block[42,44]
      prelude[0]: Percentage[37,41] value=100 integer value[37,40]
      prelude[1]: Whitespace[41,42] value=" "
```

## prints {"mode":"beautify"}: code

```
@-webkit-keyframes foo {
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
@-webkit-keyframes foo{}
```

## prints {"mode":"copy"}: code

```
@-webkit-keyframes foo { 0% {} 0% {} 100% {} }
```
