## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: AtRule[0,12] name="property" name[1,9] block[10,12]
    prelude: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
@property {
}

```

## prints {"mode":"minify"}: code

```
@property{}
```

## prints {"mode":"copy"}: code

```
@property {}
```
