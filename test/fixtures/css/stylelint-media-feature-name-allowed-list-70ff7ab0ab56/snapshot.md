## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] dimension[8,13|8,11|11,13]integer whitespace[13,14] delim[14,15] whitespace[15,16] ident[16,24] whitespace[24,25] delim[25,26] whitespace[26,27] dimension[27,33|27,31|31,33]integer right-parenthesis[33,34] whitespace[34,35] left-curly-bracket[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: AtRule[0,38] name="media" name[1,6] block[35,38]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,34] value="("
      value[0]: Dimension[8,13] name="px" value=400 integer name[11,13] value[8,11]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Delim[14,15] value="<"
      value[3]: Whitespace[15,16] value=" "
      value[4]: Ident[16,24] value="my-width"
      value[5]: Whitespace[24,25] value=" "
      value[6]: Delim[25,26] value="<"
      value[7]: Whitespace[26,27] value=" "
      value[8]: Dimension[27,33] name="px" value=1000 integer name[31,33] value[27,31]
    prelude[2]: Whitespace[34,35] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (400px < my-width < 1000px) {
}

```

## prints {"mode":"copy"}: code

```
@media (400px < my-width < 1000px) { }
```
