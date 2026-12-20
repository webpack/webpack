## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] ident[17,21] whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] whitespace[24,25] percentage[25,28|25,27]integer comma[28,29] percentage[29,32|29,31]integer whitespace[32,33] left-curly-bracket[33,34] right-curly-bracket[34,35] whitespace[35,36] ident[36,38] whitespace[38,39] left-curly-bracket[39,40] right-curly-bracket[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: AtRule[0,43] name="keyframes" name[1,10] block[15,43]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
    rules[0]: QualifiedRule[17,24] block[22,24]
      prelude[0]: Ident[17,21] value="from"
      prelude[1]: Whitespace[21,22] value=" "
    rules[1]: QualifiedRule[25,35] block[33,35]
      prelude[0]: Percentage[25,28] value=20 integer value[25,27]
      prelude[1]: Comma[28,29] value=","
      prelude[2]: Percentage[29,32] value=80 integer value[29,31]
      prelude[3]: Whitespace[32,33] value=" "
    rules[2]: QualifiedRule[36,41] block[39,41]
      prelude[0]: Ident[36,38] value="to"
      prelude[1]: Whitespace[38,39] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
  from {
  }
  20%,
  80% {
  }
  to {
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes foo{}
```

## prints {"mode":"copy"}: code

```
@keyframes foo { from {} 20%,80% {} to {} }
```
