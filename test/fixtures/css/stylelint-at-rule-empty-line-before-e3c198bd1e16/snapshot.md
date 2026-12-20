## tokenizes: tokens

```
whitespace[0,2] at-keyword[2,12|3,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: AtRule[2,15] name="font-face" name[3,12] block[13,15]
    prelude: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
@font-face {
}

```

## prints {"mode":"minify"}: code

```
@font-face{}
```

## prints {"mode":"copy"}: code

```


@font-face {}
```
