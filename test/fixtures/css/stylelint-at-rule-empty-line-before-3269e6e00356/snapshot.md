## tokenizes: tokens

```
at-keyword[0,18|1,18] whitespace[18,19] ident[19,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] whitespace[25,27] at-keyword[27,33|28,33] whitespace[33,34] left-curly-bracket[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules[0]: AtRule[0,25] name="-webkit-keyframes" name[1,18] block[23,25]
    prelude[0]: Whitespace[18,19] value=" "
    prelude[1]: Ident[19,22] value="foo"
    prelude[2]: Whitespace[22,23] value=" "
  rules[1]: AtRule[27,36] name="media" name[28,33] block[34,36]
    prelude: Whitespace[33,34] value=" "
```

## prints {"mode":"beautify"}: code

```
@-webkit-keyframes foo {
}

@media {
}

```

## prints {"mode":"minify"}: code

```
@-webkit-keyframes foo{}
```

## prints {"mode":"copy"}: code

```
@-webkit-keyframes foo {}

@media {}
```
