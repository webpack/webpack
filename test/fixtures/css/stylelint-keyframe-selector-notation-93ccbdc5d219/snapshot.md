## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] ident[17,21] whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] whitespace[24,25] percentage[25,28|25,27]integer whitespace[28,29] left-curly-bracket[29,30] right-curly-bracket[30,31] whitespace[31,32] ident[32,34] whitespace[34,35] left-curly-bracket[35,36] right-curly-bracket[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: AtRule[0,39] name="keyframes" name[1,10] block[15,39]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
    rules[0]: QualifiedRule[17,24] block[22,24]
      prelude[0]: Ident[17,21] value="from"
      prelude[1]: Whitespace[21,22] value=" "
    rules[1]: QualifiedRule[25,31] block[29,31]
      prelude[0]: Percentage[25,28] value=50 integer value[25,27]
      prelude[1]: Whitespace[28,29] value=" "
    rules[2]: QualifiedRule[32,37] block[35,37]
      prelude[0]: Ident[32,34] value="to"
      prelude[1]: Whitespace[34,35] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
  from {
  }
  50% {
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
@keyframes foo { from {} 50% {} to {} }
```
