## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] whitespace[12,13] ident[13,16] whitespace[16,17] comment[17,32|19,30|17,19]/* left-parenthesis[32,33] ident[33,42] colon[42,43] whitespace[43,44] dimension[44,48|44,46|46,48]integer right-parenthesis[48,49] whitespace[49,50] left-curly-bracket[50,51] whitespace[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: AtRule[0,53] name="media" name[1,6] block[50,53]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    prelude[2]: Whitespace[12,13] value=" "
    prelude[3]: Ident[13,16] value="and"
    prelude[4]: Whitespace[16,17] value=" "
    prelude[5]: SimpleBlock[32,49] value="("
      value[0]: Ident[33,42] value="max-width"
      value[1]: Colon[42,43] value=":"
      value[2]: Whitespace[43,44] value=" "
      value[3]: Dimension[44,48] name="em" value=50 integer name[46,48] value[44,46]
    prelude[6]: Whitespace[49,50] value=" "
```

## prints {"mode":"beautify"}: code

```
@media print and /* a comment */(max-width: 50em) {
}

```

## prints {"mode":"copy"}: code

```
@media print and /* a comment */(max-width: 50em) { }
```
