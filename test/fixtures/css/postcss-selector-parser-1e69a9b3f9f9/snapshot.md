## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] whitespace[18,19] dimension[19,24|19,22|22,24]integer right-parenthesis[24,25] whitespace[25,26] ident[26,29] whitespace[29,30] left-parenthesis[30,31] ident[31,42] colon[42,43] whitespace[43,44] ident[44,53] right-parenthesis[53,54] left-curly-bracket[54,55] ident[55,60] colon[60,61] ident[61,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules: AtRule[0,65] name="media" name[1,6] block[54,65]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,25] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Whitespace[18,19] value=" "
      value[3]: Dimension[19,24] name="px" value=700 integer name[22,24] value[19,22]
    prelude[2]: Whitespace[25,26] value=" "
    prelude[3]: Ident[26,29] value="and"
    prelude[4]: Whitespace[29,30] value=" "
    prelude[5]: SimpleBlock[30,54] value="("
      value[0]: Ident[31,42] value="orientation"
      value[1]: Colon[42,43] value=":"
      value[2]: Whitespace[43,44] value=" "
      value[3]: Ident[44,53] value="landscape"
    declarations: Declaration[55,64] name="color" name[55,60] value[61,64]
      value: Ident[61,64] value="red"
```

## prints {"mode":"beautify"}: code

```
@media (min-width: 700px) and (orientation: landscape) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
@media (width>=700px) and (orientation:landscape){color:red}
```

## prints {"mode":"copy"}: code

```
@media (min-width: 700px) and (orientation: landscape){color:red}
```
