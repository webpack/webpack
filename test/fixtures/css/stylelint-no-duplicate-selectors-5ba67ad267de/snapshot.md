## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] percentage[15,17|15,16]integer whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] whitespace[20,21] right-curly-bracket[21,22] whitespace[22,23] at-keyword[23,33|24,33] whitespace[33,34] ident[34,35] whitespace[35,36] left-curly-bracket[36,37] whitespace[37,38] percentage[38,40|38,39]integer whitespace[40,41] left-curly-bracket[41,42] right-curly-bracket[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules[0]: AtRule[0,22] name="keyframes" name[1,10] block[13,22]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="a"
    prelude[2]: Whitespace[12,13] value=" "
    rules: QualifiedRule[15,20] block[18,20]
      prelude[0]: Percentage[15,17] value=0 integer value[15,16]
      prelude[1]: Whitespace[17,18] value=" "
  rules[1]: AtRule[23,45] name="keyframes" name[24,33] block[36,45]
    prelude[0]: Whitespace[33,34] value=" "
    prelude[1]: Ident[34,35] value="b"
    prelude[2]: Whitespace[35,36] value=" "
    rules: QualifiedRule[38,43] block[41,43]
      prelude[0]: Percentage[38,40] value=0 integer value[38,39]
      prelude[1]: Whitespace[40,41] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes a {
  0% {
  }
}
@keyframes b {
  0% {
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes a{}@keyframes b{}
```

## prints {"mode":"copy"}: code

```
@keyframes a { 0% {} } @keyframes b { 0% {} }
```
