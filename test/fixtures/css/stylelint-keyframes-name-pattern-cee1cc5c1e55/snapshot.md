## tokenizes: tokens

```
at-keyword[0,18|1,18] whitespace[18,19] ident[19,26] whitespace[26,27] left-curly-bracket[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: AtRule[0,29] name="-webkit-keyframes" name[1,18] block[27,29]
    prelude[0]: Whitespace[18,19] value=" "
    prelude[1]: Ident[19,26] value="foo-bar"
    prelude[2]: Whitespace[26,27] value=" "
```

## prints {"mode":"beautify"}: code

```
@-webkit-keyframes foo-bar {
}

```

## prints {"mode":"minify"}: code

```
@-webkit-keyframes foo-bar{}
```

## prints {"mode":"copy"}: code

```
@-webkit-keyframes foo-bar {}
```
