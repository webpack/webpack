## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] whitespace[13,14] delim[14,15] whitespace[15,16] dimension[16,19|16,17|17,19]integer right-parenthesis[19,20] whitespace[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] whitespace[23,24] at-keyword[24,30|25,30] whitespace[30,31] left-parenthesis[31,32] ident[32,37] whitespace[37,38] delim[38,39] whitespace[39,40] dimension[40,43|40,41|41,43]integer right-parenthesis[43,44] whitespace[44,45] left-curly-bracket[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules[0]: AtRule[0,23] name="media" name[1,6] block[21,23]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,20] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Delim[14,15] value="="
      value[3]: Whitespace[15,16] value=" "
      value[4]: Dimension[16,19] name="px" value=1 integer name[17,19] value[16,17]
    prelude[2]: Whitespace[20,21] value=" "
  rules[1]: AtRule[24,47] name="media" name[25,30] block[45,47]
    prelude[0]: Whitespace[30,31] value=" "
    prelude[1]: SimpleBlock[31,44] value="("
      value[0]: Ident[32,37] value="width"
      value[1]: Whitespace[37,38] value=" "
      value[2]: Delim[38,39] value="="
      value[3]: Whitespace[39,40] value=" "
      value[4]: Dimension[40,43] name="px" value=2 integer name[41,43] value[40,41]
    prelude[2]: Whitespace[44,45] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (width = 1px) {
}
@media (width = 2px) {
}

```

## prints {"mode":"copy"}: code

```
@media (width = 1px) {} @media (width = 2px) {}
```
