## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: AtRule[0,17] name="your-at-rule" name[1,13] block[14,17]
    prelude: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
@your-at-rule {
}

```

## prints {"mode":"minify"}: code

```
@your-at-rule{}
```

## prints {"mode":"copy"}: code

```
@your-at-rule { }
```
