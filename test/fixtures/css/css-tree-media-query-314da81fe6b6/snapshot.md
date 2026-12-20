## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,11] whitespace[11,12] delim[12,13] whitespace[13,14] number[14,17]integer whitespace[17,18] number[18,21]integer right-parenthesis[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: AtRule[0,24] name="media" name[1,6] block[22,24]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,22] value="("
      value[0]: Ident[8,11] value="foo"
      value[1]: Whitespace[11,12] value=" "
      value[2]: Delim[12,13] value=">"
      value[3]: Whitespace[13,14] value=" "
      value[4]: Number[14,17] value=123 integer value[14,17]
      value[5]: Whitespace[17,18] value=" "
      value[6]: Number[18,21] value=123 integer value[18,21]
```

## prints {"mode":"beautify"}: code

```
@media (foo > 123 123) {
}

```

## prints {"mode":"copy"}: code

```
@media (foo > 123 123){}
```
