## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,15] whitespace[15,16] ident[16,19] whitespace[19,20] left-parenthesis[20,21] ident[21,30] colon[30,31] whitespace[31,32] dimension[32,36|32,34|34,36]integer right-parenthesis[36,37] comma[37,38] whitespace[38,39] ident[39,45] whitespace[45,46] ident[46,49] whitespace[49,50] left-parenthesis[50,51] ident[51,60] colon[60,61] whitespace[61,62] dimension[62,66|62,64|64,66]integer right-parenthesis[66,67] whitespace[67,68] left-curly-bracket[68,69] whitespace[69,70] right-curly-bracket[70,71] end=71
```

## parses: tree

```
Stylesheet[0,71]
  rules: AtRule[0,71] name="media" name[1,6] block[68,71]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,15] value="handheld"
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: Ident[16,19] value="and"
    prelude[4]: Whitespace[19,20] value=" "
    prelude[5]: SimpleBlock[20,37] value="("
      value[0]: Ident[21,30] value="max-width"
      value[1]: Colon[30,31] value=":"
      value[2]: Whitespace[31,32] value=" "
      value[3]: Dimension[32,36] name="em" value=20 integer name[34,36] value[32,34]
    prelude[6]: Comma[37,38] value=","
    prelude[7]: Whitespace[38,39] value=" "
    prelude[8]: Ident[39,45] value="screen"
    prelude[9]: Whitespace[45,46] value=" "
    prelude[10]: Ident[46,49] value="and"
    prelude[11]: Whitespace[49,50] value=" "
    prelude[12]: SimpleBlock[50,67] value="("
      value[0]: Ident[51,60] value="min-width"
      value[1]: Colon[60,61] value=":"
      value[2]: Whitespace[61,62] value=" "
      value[3]: Dimension[62,66] name="em" value=20 integer name[64,66] value[62,64]
    prelude[13]: Whitespace[67,68] value=" "
```

## prints {"mode":"beautify"}: code

```
@media handheld and (max-width: 20em), screen and (min-width: 20em) {
}

```

## prints {"mode":"copy"}: code

```
@media handheld and (max-width: 20em), screen and (min-width: 20em) { }
```
