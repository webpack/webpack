## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] whitespace[10,11] ident[11,16] comma[16,17] whitespace[17,18] left-parenthesis[18,19] whitespace[19,20] ident[20,29] whitespace[29,31] colon[31,32] whitespace[32,33] dimension[33,36|33,34|34,36]integer whitespace[36,37] right-parenthesis[37,38] whitespace[38,39] left-curly-bracket[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="media" name[1,6] block[39,41]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="not"
    prelude[2]: Whitespace[10,11] value=" "
    prelude[3]: Ident[11,16] value="print"
    prelude[4]: Comma[16,17] value=","
    prelude[5]: Whitespace[17,18] value=" "
    prelude[6]: SimpleBlock[18,38] value="("
      value[0]: Whitespace[19,20] value=" "
      value[1]: Ident[20,29] value="min-width"
      value[2]: Whitespace[29,31] value="  "
      value[3]: Colon[31,32] value=":"
      value[4]: Whitespace[32,33] value=" "
      value[5]: Dimension[33,36] name="px" value=1 integer name[34,36] value[33,34]
      value[6]: Whitespace[36,37] value=" "
    prelude[7]: Whitespace[38,39] value=" "
```

## prints {"mode":"beautify"}: code

```
@media not print, (min-width: 1px) {
}

```

## prints {"mode":"copy"}: code

```
@media not print, ( min-width  : 1px ) {}
```
