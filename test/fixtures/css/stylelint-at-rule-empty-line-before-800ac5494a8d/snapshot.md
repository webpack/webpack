## tokenizes: tokens

```
at-keyword[0,18|1,18] whitespace[18,19] ident[19,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] whitespace[25,26] at-keyword[26,44|27,44] whitespace[44,45] ident[45,48] whitespace[48,49] left-curly-bracket[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules[0]: AtRule[0,25] name="-webkit-keyframes" name[1,18] block[23,25]
    prelude[0]: Whitespace[18,19] value=" "
    prelude[1]: Ident[19,22] value="foo"
    prelude[2]: Whitespace[22,23] value=" "
  rules[1]: AtRule[26,51] name="-webkit-keyframes" name[27,44] block[49,51]
    prelude[0]: Whitespace[44,45] value=" "
    prelude[1]: Ident[45,48] value="bar"
    prelude[2]: Whitespace[48,49] value=" "
```

## prints {"mode":"beautify"}: code

```
@-webkit-keyframes foo {
}
@-webkit-keyframes bar {
}

```

## prints {"mode":"minify"}: code

```
@-webkit-keyframes foo{}@-webkit-keyframes bar{}
```

## prints {"mode":"copy"}: code

```
@-webkit-keyframes foo {} @-webkit-keyframes bar {}
```
