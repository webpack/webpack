## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] left-parenthesis[8,9] whitespace[9,10] right-parenthesis[10,11] right-parenthesis[11,12] left-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: AtRule[0,13] name="media" name[1,6] block[12,13]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,12] value="("
      value: SimpleBlock[8,11] value="("
        value: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (( )) {
}

```

## prints {"mode":"copy"}: code

```
@media (( )){
```
