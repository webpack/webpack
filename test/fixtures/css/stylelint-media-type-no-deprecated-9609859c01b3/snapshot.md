## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-parenthesis[15,16] ident[16,21] colon[21,22] whitespace[22,23] number[23,24]integer right-parenthesis[24,25] whitespace[25,26] left-curly-bracket[26,27] right-curly-bracket[27,28] whitespace[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: AtRule[0,28] name="media" name[1,6] block[26,28]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    prelude[2]: Whitespace[10,11] value=" "
    prelude[3]: Ident[11,14] value="and"
    prelude[4]: Whitespace[14,15] value=" "
    prelude[5]: SimpleBlock[15,25] value="("
      value[0]: Ident[16,21] value="color"
      value[1]: Colon[21,22] value=":"
      value[2]: Whitespace[22,23] value=" "
      value[3]: Number[23,24] value=8 integer value[23,24]
    prelude[6]: Whitespace[25,26] value=" "
```

## prints {"mode":"beautify"}: code

```
@media all and (color: 8) {
}

```

## prints {"mode":"copy"}: code

```
@media all and (color: 8) {} 
```
