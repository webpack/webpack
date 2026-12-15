## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] percentage[17,19|17,18]integer comma[19,20] percentage[20,24|20,23]integer whitespace[24,25] left-curly-bracket[25,26] right-curly-bracket[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: AtRule[0,29] name="keyframes" name[1,10] block[15,29]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
    rules: QualifiedRule[17,27] block[25,27]
      prelude[0]: Percentage[17,19] value=0 integer value[17,18]
      prelude[1]: Comma[19,20] value=","
      prelude[2]: Percentage[20,24] value=100 integer value[20,23]
      prelude[3]: Whitespace[24,25] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
  0%,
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
@keyframes foo { 0%,100% {} }
```
