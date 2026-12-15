## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] number[8,9]integer whitespace[9,10] number[10,11]integer right-parenthesis[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: AtRule[0,14] name="media" name[1,6] block[12,14]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,12] value="("
      value[0]: Number[8,9] value=1 integer value[8,9]
      value[1]: Whitespace[9,10] value=" "
      value[2]: Number[10,11] value=2 integer value[10,11]
```

## prints {"mode":"beautify"}: code

```
@media (1 2) {
}

```

## prints {"mode":"copy"}: code

```
@media (1 2){}
```
