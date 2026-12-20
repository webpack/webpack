## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] dimension[8,13|8,10|10,13]integer whitespace[13,14] delim[14,15] delim[15,16] whitespace[16,17] ident[17,23] whitespace[23,24] delim[24,25] delim[25,26] whitespace[26,27] dimension[27,32|27,29|29,32]integer right-parenthesis[32,33] whitespace[33,34] left-curly-bracket[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: AtRule[0,36] name="media" name[1,6] block[34,36]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,33] value="("
      value[0]: Dimension[8,13] name="rem" value=30 integer name[10,13] value[8,10]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Delim[14,15] value="<"
      value[3]: Delim[15,16] value="="
      value[4]: Whitespace[16,17] value=" "
      value[5]: Ident[17,23] value="height"
      value[6]: Whitespace[23,24] value=" "
      value[7]: Delim[24,25] value="<"
      value[8]: Delim[25,26] value="="
      value[9]: Whitespace[26,27] value=" "
      value[10]: Dimension[27,32] name="rem" value=50 integer name[29,32] value[27,29]
    prelude[2]: Whitespace[33,34] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (30rem <= height <= 50rem) {
}

```

## prints {"mode":"copy"}: code

```
@media (30rem <= height <= 50rem) {}
```
