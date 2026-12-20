## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] dimension[8,13|8,11|11,13]integer whitespace[13,14] delim[14,15] whitespace[15,16] ident[16,22] whitespace[22,23] delim[23,24] whitespace[24,25] dimension[25,31|25,29|29,31]integer right-parenthesis[31,32] whitespace[32,33] left-curly-bracket[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: AtRule[0,36] name="media" name[1,6] block[33,36]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,32] value="("
      value[0]: Dimension[8,13] name="px" value=400 integer name[11,13] value[8,11]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Delim[14,15] value="<"
      value[3]: Whitespace[15,16] value=" "
      value[4]: Ident[16,22] value="height"
      value[5]: Whitespace[22,23] value=" "
      value[6]: Delim[23,24] value="<"
      value[7]: Whitespace[24,25] value=" "
      value[8]: Dimension[25,31] name="px" value=1000 integer name[29,31] value[25,29]
    prelude[2]: Whitespace[32,33] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (400px < height < 1000px) {
}

```

## prints {"mode":"copy"}: code

```
@media (400px < height < 1000px) { }
```
