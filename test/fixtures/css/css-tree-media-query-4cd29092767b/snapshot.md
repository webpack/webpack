## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] right-parenthesis[8,9] left-curly-bracket[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: AtRule[0,11] name="media" name[1,6] block[9,11]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,9] value="("
```

## prints {"mode":"beautify"}: code

```
@media () {
}

```

## prints {"mode":"copy"}: code

```
@media (){}
```
