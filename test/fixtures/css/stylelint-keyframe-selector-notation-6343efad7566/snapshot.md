## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] ident[17,21] whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] whitespace[24,25] ident[25,29] whitespace[29,30] left-curly-bracket[30,31] right-curly-bracket[31,32] whitespace[32,33] ident[33,35] whitespace[35,36] left-curly-bracket[36,37] right-curly-bracket[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: AtRule[0,40] name="keyframes" name[1,10] block[15,40]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
    rules[0]: QualifiedRule[17,24] block[22,24]
      prelude[0]: Ident[17,21] value="from"
      prelude[1]: Whitespace[21,22] value=" "
    rules[1]: QualifiedRule[25,32] block[30,32]
      prelude[0]: Ident[25,29] value="from"
      prelude[1]: Whitespace[29,30] value=" "
    rules[2]: QualifiedRule[33,38] block[36,38]
      prelude[0]: Ident[33,35] value="to"
      prelude[1]: Whitespace[35,36] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
  from {
  }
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
@keyframes foo { from {} from {} to {} }
```
