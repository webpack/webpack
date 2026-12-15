## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] dimension[8,13|8,11|11,13]integer delim[13,14] ident[14,17] delim[17,18] dimension[18,23|18,21|21,23]integer right-parenthesis[23,24] left-curly-bracket[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: AtRule[0,26] name="media" name[1,6] block[24,26]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,24] value="("
      value[0]: Dimension[8,13] name="px" value=100 integer name[11,13] value[8,11]
      value[1]: Delim[13,14] value="<"
      value[2]: Ident[14,17] value="bar"
      value[3]: Delim[17,18] value="<"
      value[4]: Dimension[18,23] name="px" value=200 integer name[21,23] value[18,21]
```

## prints {"mode":"beautify"}: code

```
@media (100px<bar<200px) {
}

```

## prints {"mode":"copy"}: code

```
@media (100px<bar<200px){}
```
