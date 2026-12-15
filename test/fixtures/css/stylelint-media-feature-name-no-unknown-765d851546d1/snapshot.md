## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,30] colon[30,31] whitespace[31,32] dimension[32,36|32,34|34,36]integer right-parenthesis[36,37] whitespace[37,38] left-curly-bracket[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="media" name[1,6] block[38,41]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,17] value="and"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: SimpleBlock[18,37] value="("
      value[0]: Ident[19,30] value="YOUR-custom"
      value[1]: Colon[30,31] value=":"
      value[2]: Whitespace[31,32] value=" "
      value[3]: Dimension[32,36] name="px" value=10 integer name[34,36] value[32,34]
    prelude[6]: Whitespace[37,38] value=" "
```

## prints {"mode":"beautify"}: code

```
@media screen and (your-custom: 10px) {
}

```

## prints {"mode":"copy"}: code

```
@media screen and (YOUR-custom: 10px) { }
```
