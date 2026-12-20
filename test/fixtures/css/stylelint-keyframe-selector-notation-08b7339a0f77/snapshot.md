## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] percentage[17,19|17,18]integer comma[19,20] whitespace[20,21] percentage[21,23|21,22]integer whitespace[23,24] left-curly-bracket[24,25] right-curly-bracket[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: AtRule[0,28] name="keyframes" name[1,10] block[15,28]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
    rules: QualifiedRule[17,26] block[24,26]
      prelude[0]: Percentage[17,19] value=0 integer value[17,18]
      prelude[1]: Comma[19,20] value=","
      prelude[2]: Whitespace[20,21] value=" "
      prelude[3]: Percentage[21,23] value=0 integer value[21,22]
      prelude[4]: Whitespace[23,24] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
  0%,
  0% {
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes foo{}
```

## prints {"mode":"copy"}: code

```
@keyframes foo { 0%, 0% {} }
```
