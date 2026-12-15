## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] ident[17,24] whitespace[24,25] percentage[25,27|25,26]integer whitespace[27,28] left-curly-bracket[28,29] right-curly-bracket[29,30] whitespace[30,31] ident[31,38] whitespace[38,39] percentage[39,43|39,42]integer whitespace[43,44] left-curly-bracket[44,45] right-curly-bracket[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: AtRule[0,48] name="keyframes" name[1,10] block[15,48]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
    rules[0]: QualifiedRule[17,30] block[28,30]
      prelude[0]: Ident[17,24] value="contain"
      prelude[1]: Whitespace[24,25] value=" "
      prelude[2]: Percentage[25,27] value=0 integer value[25,26]
      prelude[3]: Whitespace[27,28] value=" "
    rules[1]: QualifiedRule[31,46] block[44,46]
      prelude[0]: Ident[31,38] value="contain"
      prelude[1]: Whitespace[38,39] value=" "
      prelude[2]: Percentage[39,43] value=100 integer value[39,42]
      prelude[3]: Whitespace[43,44] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
  contain 0% {
  }
  contain 100% {
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes foo{}
```

## prints {"mode":"copy"}: code

```
@keyframes foo { contain 0% {} contain 100% {} }
```
