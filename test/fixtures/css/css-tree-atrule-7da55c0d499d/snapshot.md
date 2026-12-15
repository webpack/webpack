## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: AtRule[0,12] name="font-face" name[1,10] block[11,12]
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
@font-face {
```
