## tokenizes: tokens

```
at-keyword[0,16|1,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: AtRule[0,20] name="unknown-at-rule" name[1,16] block[17,20]
    prelude: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
@unknown-at-rule {
}

```

## prints {"mode":"minify"}: code

```
@unknown-at-rule{}
```

## prints {"mode":"copy"}: code

```
@unknown-at-rule { }
```
