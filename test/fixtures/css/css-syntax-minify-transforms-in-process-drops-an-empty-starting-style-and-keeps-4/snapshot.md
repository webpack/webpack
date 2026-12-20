## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: AtRule[0,10] name="layer" name[1,6] block[8,10]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="l"
```

## prints {"mode":"beautify"}: code

```
@layer l {
}

```

## prints {"mode":"minify"}: code

```
@layer l{}
```

## prints {"mode":"copy"}: code

```
@layer l{}
```
