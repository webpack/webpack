## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] percentage[15,17|15,16]integer comma[17,18] whitespace[18,19] percentage[19,25|19,24]number whitespace[25,26] left-curly-bracket[26,27] right-curly-bracket[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: AtRule[0,30] name="keyframes" name[1,10] block[13,30]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="a"
    prelude[2]: Whitespace[12,13] value=" "
    rules: QualifiedRule[15,28] block[26,28]
      prelude[0]: Percentage[15,17] value=0 integer value[15,16]
      prelude[1]: Comma[17,18] value=","
      prelude[2]: Whitespace[18,19] value=" "
      prelude[3]: Percentage[19,25] value=48.59 value[19,24]
      prelude[4]: Whitespace[25,26] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes a {
  0%,
  48.59% {
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes a{}
```

## prints {"mode":"copy"}: code

```
@keyframes a { 0%, 48.59% {} }
```
