## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] delim[13,14] dimension[14,17|14,15|15,17]integer right-parenthesis[17,18] whitespace[18,19] ident[19,22] whitespace[22,23] left-parenthesis[23,24] ident[24,29] delim[29,30] dimension[30,33|30,31|31,33]integer right-parenthesis[33,34] left-curly-bracket[34,35] ident[35,36] left-curly-bracket[36,37] ident[37,38] colon[38,39] ident[39,40] right-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: AtRule[0,42] name="media" name[1,6] block[34,42]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,18] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Delim[13,14] value=">"
      value[2]: Dimension[14,17] name="px" value=1 integer name[15,17] value[14,15]
    prelude[2]: Whitespace[18,19] value=" "
    prelude[3]: Ident[19,22] value="and"
    prelude[4]: Whitespace[22,23] value=" "
    prelude[5]: SimpleBlock[23,34] value="("
      value[0]: Ident[24,29] value="width"
      value[1]: Delim[29,30] value="<"
      value[2]: Dimension[30,33] name="px" value=2 integer name[31,33] value[30,31]
    rules: QualifiedRule[35,41] block[36,41]
      prelude: Ident[35,36] value="a"
      declarations: Declaration[37,40] name="b" name[37,38] value[39,40]
        value: Ident[39,40] value="c"
```

## prints {"mode":"beautify"}: code

```
@media (width>1px) and (width<2px) {
  a {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (1px<width<2px){a{b:c}}
```

## prints {"mode":"copy"}: code

```
@media (width>1px) and (width<2px){a{b:c}}
```
