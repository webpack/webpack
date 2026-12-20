## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] percentage[15,18|15,17]number whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: AtRule[0,23] name="keyframes" name[1,10] block[13,23]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="a"
    prelude[2]: Whitespace[12,13] value=" "
    rules: QualifiedRule[15,21] block[19,21]
      prelude[0]: Percentage[15,18] value=0.5 value[15,17]
      prelude[1]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes a {
  .5% {
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes a{}
```

## prints {"mode":"copy"}: code

```
@keyframes a { .5% {} }
```
