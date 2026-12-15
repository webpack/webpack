## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] percentage[17,21|17,20]integer comma[21,22] whitespace[22,23] percentage[23,25|23,24]integer whitespace[25,26] left-curly-bracket[26,27] right-curly-bracket[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: AtRule[0,30] name="keyframes" name[1,10] block[15,30]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
    rules: QualifiedRule[17,28] block[26,28]
      prelude[0]: Percentage[17,21] value=100 integer value[17,20]
      prelude[1]: Comma[21,22] value=","
      prelude[2]: Whitespace[22,23] value=" "
      prelude[3]: Percentage[23,25] value=0 integer value[23,24]
      prelude[4]: Whitespace[25,26] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
  100%,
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
@keyframes foo { 100%, 0% {} }
```
