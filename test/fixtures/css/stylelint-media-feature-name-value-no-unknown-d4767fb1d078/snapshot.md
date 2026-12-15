## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,23] colon[23,24] whitespace[24,25] number[25,30]integer right-parenthesis[30,31] whitespace[31,32] left-curly-bracket[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: AtRule[0,34] name="media" name[1,6] block[32,34]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,31] value="("
      value[0]: Ident[8,23] value="max-color-index"
      value[1]: Colon[23,24] value=":"
      value[2]: Whitespace[24,25] value=" "
      value[3]: Number[25,30] value=30000 integer value[25,30]
    prelude[2]: Whitespace[31,32] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (max-color-index: 30000) {
}

```

## prints {"mode":"copy"}: code

```
@media (max-color-index: 30000) {}
```
