## tokenizes: tokens

```
at-keyword[0,18|1,18] whitespace[18,19] ident[19,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] whitespace[25,27] at-keyword[27,45|28,45] whitespace[45,46] ident[46,49] whitespace[49,50] left-curly-bracket[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules[0]: AtRule[0,25] name="-webkit-keyframes" name[1,18] block[23,25]
    prelude[0]: Whitespace[18,19] value=" "
    prelude[1]: Ident[19,22] value="foo"
    prelude[2]: Whitespace[22,23] value=" "
  rules[1]: AtRule[27,52] name="-webkit-keyframes" name[28,45] block[50,52]
    prelude[0]: Whitespace[45,46] value=" "
    prelude[1]: Ident[46,49] value="bar"
    prelude[2]: Whitespace[49,50] value=" "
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
@-webkit-keyframes foo {}

@-webkit-keyframes bar {}
```
