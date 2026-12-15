## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] whitespace[19,20] ident[20,34] whitespace[34,35] colon[35,36] whitespace[36,38] dimension[38,43|38,39|39,43]integer whitespace[43,44] right-parenthesis[44,45] whitespace[45,46] left-curly-bracket[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: AtRule[0,48] name="media" name[1,6] block[46,48]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,17] value="and"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: SimpleBlock[18,45] value="("
      value[0]: Whitespace[19,20] value=" "
      value[1]: Ident[20,34] value="min-resolution"
      value[2]: Whitespace[34,35] value=" "
      value[3]: Colon[35,36] value=":"
      value[4]: Whitespace[36,38] value="  "
      value[5]: Dimension[38,43] name="dpcm" value=2 integer name[39,43] value[38,39]
      value[6]: Whitespace[43,44] value=" "
    prelude[6]: Whitespace[45,46] value=" "
```

## prints {"mode":"beautify"}: code

```
@media screen and (min-resolution: 2dpcm) {
}

```

## prints {"mode":"copy"}: code

```
@media screen and ( min-resolution :  2dpcm ) {}
```
