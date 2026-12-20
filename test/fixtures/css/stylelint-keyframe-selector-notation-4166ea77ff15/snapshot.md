## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] percentage[17,19|17,18]integer comma[19,20] ident[20,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: AtRule[0,27] name="keyframes" name[1,10] block[15,27]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
    rules: QualifiedRule[17,25] block[23,25]
      prelude[0]: Percentage[17,19] value=0 integer value[17,18]
      prelude[1]: Comma[19,20] value=","
      prelude[2]: Ident[20,22] value="TO"
      prelude[3]: Whitespace[22,23] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
  0%,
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
@keyframes foo { 0%,TO {} }
```
