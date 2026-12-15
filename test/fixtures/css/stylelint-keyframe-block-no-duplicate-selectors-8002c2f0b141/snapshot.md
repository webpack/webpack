## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] percentage[17,19|17,18]integer whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] whitespace[22,23] percentage[23,27|23,26]integer whitespace[27,28] left-curly-bracket[28,29] right-curly-bracket[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: AtRule[0,32] name="keyframes" name[1,10] block[15,32]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
    rules[0]: QualifiedRule[17,22] block[20,22]
      prelude[0]: Percentage[17,19] value=0 integer value[17,18]
      prelude[1]: Whitespace[19,20] value=" "
    rules[1]: QualifiedRule[23,30] block[28,30]
      prelude[0]: Percentage[23,27] value=100 integer value[23,26]
      prelude[1]: Whitespace[27,28] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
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
@keyframes foo { 0% {} 100% {} }
```
