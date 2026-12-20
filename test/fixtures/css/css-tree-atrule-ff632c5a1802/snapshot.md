## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] left-parenthesis[14,15] ident[15,22] colon[22,23] number[23,24]integer right-parenthesis[24,25] left-curly-bracket[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: AtRule[0,27] name="media" name[1,6] block[25,27]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: SimpleBlock[14,25] value="("
      value[0]: Ident[15,22] value="feature"
      value[1]: Colon[22,23] value=":"
      value[2]: Number[23,24] value=1 integer value[23,24]
```

## prints {"mode":"beautify"}: code

```
@media screen (feature:1) {
}

```

## prints {"mode":"copy"}: code

```
@media screen (feature:1){}
```
