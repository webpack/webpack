## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] ident[17,21] whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] whitespace[24,25] percentage[25,29|25,28]integer whitespace[29,30] left-curly-bracket[30,31] right-curly-bracket[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: AtRule[0,34] name="keyframes" name[1,10] block[15,34]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
    rules[0]: QualifiedRule[17,24] block[22,24]
      prelude[0]: Ident[17,21] value="from"
      prelude[1]: Whitespace[21,22] value=" "
    rules[1]: QualifiedRule[25,32] block[30,32]
      prelude[0]: Percentage[25,29] value=100 integer value[25,28]
      prelude[1]: Whitespace[29,30] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
  from {
  }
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
@keyframes foo { from {} 100% {} }
```
