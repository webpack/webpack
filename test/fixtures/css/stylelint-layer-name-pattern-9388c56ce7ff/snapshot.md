## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-curly-bracket[7,8] right-curly-bracket[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: AtRule[0,9] name="layer" name[1,6] block[7,9]
    prelude: Whitespace[6,7] value=" "
```

## prints {"mode":"beautify"}: code

```
@layer {
}

```

## prints {"mode":"minify"}: code

```
@layer{}
```

## prints {"mode":"copy"}: code

```
@layer {}
```
