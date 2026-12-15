## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] ident[17,21] comma[21,22] percentage[22,26|22,25]integer whitespace[26,27] left-curly-bracket[27,28] right-curly-bracket[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: AtRule[0,31] name="keyframes" name[1,10] block[15,31]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
    rules: QualifiedRule[17,29] block[27,29]
      prelude[0]: Ident[17,21] value="from"
      prelude[1]: Comma[21,22] value=","
      prelude[2]: Percentage[22,26] value=100 integer value[22,25]
      prelude[3]: Whitespace[26,27] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
  from,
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
@keyframes foo { from,100% {} }
```
