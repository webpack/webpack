## tokenizes: tokens

```
at-keyword[0,18|1,18] whitespace[18,19] ident[19,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] whitespace[25,26] delim[26,27] ident[27,30] whitespace[30,31] left-curly-bracket[31,32] whitespace[32,33] ident[33,47] colon[47,48] whitespace[48,49] ident[49,52] semicolon[52,53] whitespace[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules[0]: AtRule[0,25] name="-webkit-keyframes" name[1,18] block[23,25]
    prelude[0]: Whitespace[18,19] value=" "
    prelude[1]: Ident[19,22] value="bar"
    prelude[2]: Whitespace[22,23] value=" "
  rules[1]: QualifiedRule[26,55] block[31,55]
    prelude[0]: Delim[26,27] value="."
    prelude[1]: Ident[27,30] value="baz"
    prelude[2]: Whitespace[30,31] value=" "
    declarations: Declaration[33,52] name="animation-name" name[33,47] value[49,52]
      value: Ident[49,52] value="foo"
```

## prints {"mode":"beautify"}: code

```
@-webkit-keyframes bar {
}
.baz {
  animation-name: foo;
}

```

## prints {"mode":"minify"}: code

```
@-webkit-keyframes bar{}.baz{animation-name:foo}
```

## prints {"mode":"copy"}: code

```
@-webkit-keyframes bar {} .baz { animation-name: foo; }
```
