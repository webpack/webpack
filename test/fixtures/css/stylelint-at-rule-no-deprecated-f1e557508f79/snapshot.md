## tokenizes: tokens

```
at-keyword[0,15|1,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: AtRule[0,18] name="starting-style" name[1,15] block[16,18]
    prelude: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
@starting-style {
}

```

## prints {"mode":"copy"}: code

```
@starting-style {}
```
