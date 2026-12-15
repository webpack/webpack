## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: AtRule[0,13] name="font-face" name[1,10] block[11,13]
    prelude: Whitespace[10,11] value=" "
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
