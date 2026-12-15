## tokenizes: tokens

```
at-keyword[0,18|1,18] whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: AtRule[0,21] name="-webkit-keyframes" name[1,18] block[19,21]
    prelude: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
@-webkit-keyframes {
}

```

## prints {"mode":"minify"}: code

```
@-webkit-keyframes{}
```

## prints {"mode":"copy"}: code

```
@-webkit-keyframes {}
```
