## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] whitespace[8,9] ident[9,19] colon[19,20] whitespace[20,21] comment[21,34|23,32|21,23]/* whitespace[34,35] dimension[35,37|35,36|36,37]integer whitespace[37,38] right-parenthesis[38,39] whitespace[39,40] ident[40,43] whitespace[43,44] left-parenthesis[44,45] ident[45,54] colon[54,55] whitespace[55,56] dimension[56,60|56,59|59,60]integer right-parenthesis[60,61] whitespace[61,62] left-curly-bracket[62,63] right-curly-bracket[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules: AtRule[0,64] name="media" name[1,6] block[62,64]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,39] value="("
      value[0]: Whitespace[8,9] value=" "
      value[1]: Ident[9,19] value="resolution"
      value[2]: Colon[19,20] value=":"
      value[3]: Whitespace[20,21] value=" "
      value[4]: Whitespace[34,35] value=" "
      value[5]: Dimension[35,37] name="x" value=2 integer name[36,37] value[35,36]
      value[6]: Whitespace[37,38] value=" "
    prelude[2]: Whitespace[39,40] value=" "
    prelude[3]: Ident[40,43] value="and"
    prelude[4]: Whitespace[43,44] value=" "
    prelude[5]: SimpleBlock[44,61] value="("
      value[0]: Ident[45,54] value="min-width"
      value[1]: Colon[54,55] value=":"
      value[2]: Whitespace[55,56] value=" "
      value[3]: Dimension[56,60] name="x" value=200 integer name[59,60] value[56,59]
    prelude[6]: Whitespace[61,62] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (resolution: /* comment */ 2x) and (min-width: 200x) {
}

```

## prints {"mode":"copy"}: code

```
@media ( resolution: /* comment */ 2x ) and (min-width: 200x) {}
```
