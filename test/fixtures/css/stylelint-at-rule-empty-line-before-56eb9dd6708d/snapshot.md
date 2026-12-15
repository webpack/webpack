## tokenizes: tokens

```
at-keyword[0,18|1,18] whitespace[18,19] ident[19,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] whitespace[25,26] at-keyword[26,32|27,32] whitespace[32,33] left-curly-bracket[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules[0]: AtRule[0,25] name="-webkit-keyframes" name[1,18] block[23,25]
    prelude[0]: Whitespace[18,19] value=" "
    prelude[1]: Ident[19,22] value="foo"
    prelude[2]: Whitespace[22,23] value=" "
  rules[1]: AtRule[26,35] name="media" name[27,32] block[33,35]
    prelude: Whitespace[32,33] value=" "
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
@-webkit-keyframes foo {} @media {}
```
