## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] delim[13,14] delim[14,15] dimension[15,18|15,16|16,18]integer right-parenthesis[18,19] whitespace[19,20] ident[20,23] whitespace[23,24] left-parenthesis[24,25] ident[25,31] delim[31,32] delim[32,33] dimension[33,36|33,34|34,36]integer right-parenthesis[36,37] left-curly-bracket[37,38] ident[38,39] left-curly-bracket[39,40] ident[40,41] colon[41,42] ident[42,43] right-curly-bracket[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: AtRule[0,45] name="media" name[1,6] block[37,45]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,19] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Delim[13,14] value=">"
      value[2]: Delim[14,15] value="="
      value[3]: Dimension[15,18] name="px" value=1 integer name[16,18] value[15,16]
    prelude[2]: Whitespace[19,20] value=" "
    prelude[3]: Ident[20,23] value="and"
    prelude[4]: Whitespace[23,24] value=" "
    prelude[5]: SimpleBlock[24,37] value="("
      value[0]: Ident[25,31] value="height"
      value[1]: Delim[31,32] value="<"
      value[2]: Delim[32,33] value="="
      value[3]: Dimension[33,36] name="px" value=2 integer name[34,36] value[33,34]
    rules: QualifiedRule[38,44] block[39,44]
      prelude: Ident[38,39] value="a"
      declarations: Declaration[40,43] name="b" name[40,41] value[42,43]
        value: Ident[42,43] value="c"
```

## prints {"mode":"beautify"}: code

```
@media (width>=1px) and (height<=2px) {
  a {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=1px) and (height<=2px){a{b:c}}
```

## prints {"mode":"copy"}: code

```
@media (width>=1px) and (height<=2px){a{b:c}}
```
