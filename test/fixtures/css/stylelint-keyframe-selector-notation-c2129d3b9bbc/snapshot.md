## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] ident[17,21] whitespace[21,22] percentage[22,24|22,23]integer whitespace[24,25] left-curly-bracket[25,26] right-curly-bracket[26,27] whitespace[27,28] ident[28,32] whitespace[32,33] percentage[33,37|33,36]integer whitespace[37,38] left-curly-bracket[38,39] right-curly-bracket[39,40] whitespace[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: AtRule[0,42] name="keyframes" name[1,10] block[15,42]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
    rules[0]: QualifiedRule[17,27] block[25,27]
      prelude[0]: Ident[17,21] value="exit"
      prelude[1]: Whitespace[21,22] value=" "
      prelude[2]: Percentage[22,24] value=0 integer value[22,23]
      prelude[3]: Whitespace[24,25] value=" "
    rules[1]: QualifiedRule[28,40] block[38,40]
      prelude[0]: Ident[28,32] value="exit"
      prelude[1]: Whitespace[32,33] value=" "
      prelude[2]: Percentage[33,37] value=100 integer value[33,36]
      prelude[3]: Whitespace[37,38] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
  exit 0% {
  }
  exit 100% {
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes foo{}
```

## prints {"mode":"copy"}: code

```
@keyframes foo { exit 0% {} exit 100% {} }
```
