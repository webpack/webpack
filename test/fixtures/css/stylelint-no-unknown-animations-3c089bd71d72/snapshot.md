## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] whitespace[17,18] delim[18,19] ident[19,22] whitespace[22,23] left-curly-bracket[23,24] whitespace[24,25] ident[25,39] colon[39,40] whitespace[40,41] ident[41,44] semicolon[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules[0]: AtRule[0,17] name="keyframes" name[1,10] block[15,17]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="bar"
    prelude[2]: Whitespace[14,15] value=" "
  rules[1]: QualifiedRule[18,47] block[23,47]
    prelude[0]: Delim[18,19] value="."
    prelude[1]: Ident[19,22] value="baz"
    prelude[2]: Whitespace[22,23] value=" "
    declarations: Declaration[25,44] name="animation-name" name[25,39] value[41,44]
      value: Ident[41,44] value="foo"
```

## prints {"mode":"beautify"}: code

```
@keyframes bar {
}
.baz {
  animation-name: foo;
}

```

## prints {"mode":"minify"}: code

```
@keyframes bar{}.baz{animation-name:foo}
```

## prints {"mode":"copy"}: code

```
@keyframes bar {} .baz { animation-name: foo; }
```
