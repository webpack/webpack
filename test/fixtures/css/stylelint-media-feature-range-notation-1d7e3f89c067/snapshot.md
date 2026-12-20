## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] right-parenthesis[8,9] whitespace[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: AtRule[0,12] name="media" name[1,6] block[10,12]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,9] value="("
    prelude[2]: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
@media () {
}

```

## prints {"mode":"copy"}: code

```
@media () {}
```
