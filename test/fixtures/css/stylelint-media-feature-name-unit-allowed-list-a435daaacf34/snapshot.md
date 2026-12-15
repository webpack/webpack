## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] dimension[8,13|8,11|11,13]integer whitespace[13,14] delim[14,15] delim[15,16] whitespace[16,17] ident[17,23] whitespace[23,24] delim[24,25] delim[25,26] whitespace[26,27] dimension[27,33|27,31|31,33]integer right-parenthesis[33,34] whitespace[34,36] left-curly-bracket[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: AtRule[0,38] name="media" name[1,6] block[36,38]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,34] value="("
      value[0]: Dimension[8,13] name="px" value=100 integer name[11,13] value[8,11]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Delim[14,15] value="<"
      value[3]: Delim[15,16] value="="
      value[4]: Whitespace[16,17] value=" "
      value[5]: Ident[17,23] value="height"
      value[6]: Whitespace[23,24] value=" "
      value[7]: Delim[24,25] value="<"
      value[8]: Delim[25,26] value="="
      value[9]: Whitespace[26,27] value=" "
      value[10]: Dimension[27,33] name="px" value=1000 integer name[31,33] value[27,31]
    prelude[2]: Whitespace[34,36] value="  "
```

## prints {"mode":"beautify"}: code

```
@media (100px <= height <= 1000px) {
}

```

## prints {"mode":"copy"}: code

```
@media (100px <= height <= 1000px)  {}
```
