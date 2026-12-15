## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] whitespace[13,14] delim[14,15] whitespace[15,16] number[16,17]integer right-parenthesis[17,18] whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: AtRule[0,21] name="media" name[1,6] block[19,21]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,18] value="("
      value[0]: Ident[8,13] value="color"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Delim[14,15] value=">"
      value[3]: Whitespace[15,16] value=" "
      value[4]: Number[16,17] value=0 integer value[16,17]
    prelude[2]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (color > 0) {
}

```

## prints {"mode":"copy"}: code

```
@media (color > 0) {}
```
