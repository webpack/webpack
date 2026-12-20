## tokenizes: tokens

```
at-keyword[0,11|1,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: AtRule[0,15] name="my-at-rule" name[1,11] block[12,15]
    prelude: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
@my-at-rule {
}

```

## prints {"mode":"minify"}: code

```
@my-at-rule{}
```

## prints {"mode":"copy"}: code

```
@my-at-rule { }
```
