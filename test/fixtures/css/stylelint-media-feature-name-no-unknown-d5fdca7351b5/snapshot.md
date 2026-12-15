## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] dimension[8,12|8,10|10,12]integer whitespace[12,13] delim[13,14] whitespace[14,15] ident[15,22] whitespace[22,23] delim[23,24] delim[24,25] whitespace[25,26] dimension[26,30|26,28|28,30]integer right-parenthesis[30,31] whitespace[31,32] left-curly-bracket[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: AtRule[0,35] name="media" name[1,6] block[32,35]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,31] value="("
      value[0]: Dimension[8,12] name="em" value=10 integer name[10,12] value[8,10]
      value[1]: Whitespace[12,13] value=" "
      value[2]: Delim[13,14] value="<"
      value[3]: Whitespace[14,15] value=" "
      value[4]: Ident[15,22] value="unknown"
      value[5]: Whitespace[22,23] value=" "
      value[6]: Delim[23,24] value="<"
      value[7]: Delim[24,25] value="="
      value[8]: Whitespace[25,26] value=" "
      value[9]: Dimension[26,30] name="em" value=50 integer name[28,30] value[26,28]
    prelude[2]: Whitespace[31,32] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (10em < unknown <= 50em) {
}

```

## prints {"mode":"copy"}: code

```
@media (10em < unknown <= 50em) { }
```
