## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] ident[17,21] whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] whitespace[24,25] ident[25,27] whitespace[27,28] left-curly-bracket[28,29] right-curly-bracket[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: AtRule[0,32] name="keyframes" name[1,10] block[15,32]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
    rules[0]: QualifiedRule[17,24] block[22,24]
      prelude[0]: Ident[17,21] value="from"
      prelude[1]: Whitespace[21,22] value=" "
    rules[1]: QualifiedRule[25,30] block[28,30]
      prelude[0]: Ident[25,27] value="to"
      prelude[1]: Whitespace[27,28] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
  from {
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
@keyframes foo { from {} to {} }
```
