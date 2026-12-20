## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: AtRule[0,17] name="starting-style" name[1,15] block[15,17]
```

## prints {"mode":"beautify"}: code

```
@starting-style {
}

```

## prints {"mode":"copy"}: code

```
@starting-style{}
```
