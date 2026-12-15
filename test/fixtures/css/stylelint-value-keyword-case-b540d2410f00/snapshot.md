## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] whitespace[18,19] dimension[19,24|19,22|22,24]integer right-parenthesis[24,25] whitespace[25,26] left-curly-bracket[26,27] whitespace[27,28] ident[28,33] colon[33,34] whitespace[34,35] ident[35,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="media" name[1,6] block[26,41]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,25] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Whitespace[18,19] value=" "
      value[3]: Dimension[19,24] name="px" value=768 integer name[22,24] value[19,22]
    prelude[2]: Whitespace[25,26] value=" "
    declarations: Declaration[28,38] name="color" name[28,33] value[35,38]
      value: Ident[35,38] value="red"
```

## prints {"mode":"beautify"}: code

```
@media (min-width: 768px) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
@media (width>=768px){color:red}
```

## prints {"mode":"copy"}: code

```
@media (min-width: 768px) { color: red; }
```
