## tokenizes: tokens

```
at-keyword[0,18|1,18] whitespace[18,19] ident[19,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: AtRule[0,25] name="-webkit-keyframes" name[1,18] block[23,25]
    prelude[0]: Whitespace[18,19] value=" "
    prelude[1]: Ident[19,22] value="bar"
    prelude[2]: Whitespace[22,23] value=" "
```

## prints {"mode":"beautify"}: code

```
@-webkit-keyframes bar {
}

```

## prints {"mode":"minify"}: code

```
@-webkit-keyframes bar{}
```

## prints {"mode":"copy"}: code

```
@-webkit-keyframes bar {}
```
