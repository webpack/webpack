## tokenizes: tokens

```
at-keyword[0,17|1,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: AtRule[0,21] name="MY-other-at-rule" name[1,17] block[18,21]
    prelude: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
@my-other-at-rule {
}

```

## prints {"mode":"minify"}: code

```
@my-other-at-rule{}
```

## prints {"mode":"copy"}: code

```
@MY-other-at-rule { }
```
