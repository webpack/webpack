## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] whitespace[17,19] left-parenthesis[19,20] whitespace[20,23] ident[23,32] whitespace[32,34] colon[34,35] whitespace[35,38] dimension[38,43|38,41|41,43]integer whitespace[43,44] right-parenthesis[44,45] whitespace[45,46] left-curly-bracket[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: AtRule[0,48] name="media" name[1,6] block[46,48]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,17] value="and"
    prelude[4]: Whitespace[17,19] value="  "
    prelude[5]: SimpleBlock[19,45] value="("
      value[0]: Whitespace[20,23] value="   "
      value[1]: Ident[23,32] value="min-width"
      value[2]: Whitespace[32,34] value="  "
      value[3]: Colon[34,35] value=":"
      value[4]: Whitespace[35,38] value="   "
      value[5]: Dimension[38,43] name="px" value=768 integer name[41,43] value[38,41]
      value[6]: Whitespace[43,44] value=" "
    prelude[6]: Whitespace[45,46] value=" "
```

## prints {"mode":"beautify"}: code

```
@media screen and (   min-width  :   768px ) {}
```

## prints {"mode":"copy"}: code

```
@media screen and  (   min-width  :   768px ) {}
```
