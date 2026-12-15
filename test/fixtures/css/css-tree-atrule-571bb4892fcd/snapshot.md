## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] left-curly-bracket[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: AtRule[0,10] name="import" name[1,7] block[8,10]
    prelude: Whitespace[7,8] value=" "
```

## prints {"mode":"beautify"}: code

```
@import {
}

```

## prints {"mode":"minify"}: code

```
@import{}
```

## prints {"mode":"copy"}: code

```
@import {}
```
