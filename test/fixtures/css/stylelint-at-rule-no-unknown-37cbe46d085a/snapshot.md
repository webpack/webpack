## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: AtRule[0,12] name="unknown" name[1,8] block[9,12]
    prelude: Whitespace[8,9] value=" "
```

## prints {"mode":"beautify"}: code

```
@unknown {
}

```

## prints {"mode":"minify"}: code

```
@unknown{}
```

## prints {"mode":"copy"}: code

```
@unknown { }
```
