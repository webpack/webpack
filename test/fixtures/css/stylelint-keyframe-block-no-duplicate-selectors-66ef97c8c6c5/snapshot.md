## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] ident[17,21] whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] whitespace[24,25] ident[25,27] whitespace[27,28] left-curly-bracket[28,29] right-curly-bracket[29,30] whitespace[30,31] ident[31,33] whitespace[33,34] left-curly-bracket[34,35] right-curly-bracket[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: AtRule[0,38] name="keyframes" name[1,10] block[15,38]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
    rules[0]: QualifiedRule[17,24] block[22,24]
      prelude[0]: Ident[17,21] value="from"
      prelude[1]: Whitespace[21,22] value=" "
    rules[1]: QualifiedRule[25,30] block[28,30]
      prelude[0]: Ident[25,27] value="to"
      prelude[1]: Whitespace[27,28] value=" "
    rules[2]: QualifiedRule[31,36] block[34,36]
      prelude[0]: Ident[31,33] value="to"
      prelude[1]: Whitespace[33,34] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
  from {
  }
  to {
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
@keyframes foo { from {} to {} to {} }
```
