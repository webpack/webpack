## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] ident[17,22] whitespace[22,23] percentage[23,25|23,24]integer whitespace[25,26] left-curly-bracket[26,27] right-curly-bracket[27,28] whitespace[28,29] ident[29,34] whitespace[34,35] percentage[35,39|35,38]integer whitespace[39,40] left-curly-bracket[40,41] right-curly-bracket[41,42] whitespace[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: AtRule[0,44] name="keyframes" name[1,10] block[15,44]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
    rules[0]: QualifiedRule[17,28] block[26,28]
      prelude[0]: Ident[17,22] value="cover"
      prelude[1]: Whitespace[22,23] value=" "
      prelude[2]: Percentage[23,25] value=0 integer value[23,24]
      prelude[3]: Whitespace[25,26] value=" "
    rules[1]: QualifiedRule[29,42] block[40,42]
      prelude[0]: Ident[29,34] value="cover"
      prelude[1]: Whitespace[34,35] value=" "
      prelude[2]: Percentage[35,39] value=100 integer value[35,38]
      prelude[3]: Whitespace[39,40] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
  cover 0% {
  }
  cover 100% {
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes foo{}
```

## prints {"mode":"copy"}: code

```
@keyframes foo { cover 0% {} cover 100% {} }
```
