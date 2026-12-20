## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] delim[13,14] delim[14,15] dimension[15,20|15,18|18,20]integer right-parenthesis[20,21] left-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,34] colon[34,35] function[35,46|35,45] function[46,51|46,50] percentage[51,53|51,52]integer whitespace[53,54] delim[54,55] whitespace[55,56] dimension[56,59|56,57|57,59]integer right-parenthesis[59,60] right-parenthesis[60,61] right-curly-bracket[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: AtRule[0,63] name="media" name[1,6] block[21,63]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,21] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Delim[13,14] value=">"
      value[2]: Delim[14,15] value="="
      value[3]: Dimension[15,20] name="px" value=600 integer name[18,20] value[15,18]
    rules: QualifiedRule[22,62] block[24,62]
      prelude[0]: Delim[22,23] value="."
      prelude[1]: Ident[23,24] value="a"
      declarations: Declaration[25,61] name="transform" name[25,34] value[35,61]
        value: Function[35,61] name="translateZ" name[35,45]
          value: Function[46,60] name="calc" name[46,50]
            value[0]: Percentage[51,53] value=0 integer value[51,52]
            value[1]: Whitespace[53,54] value=" "
            value[2]: Delim[54,55] value="+"
            value[3]: Whitespace[55,56] value=" "
            value[4]: Dimension[56,59] name="px" value=1 integer name[57,59] value[56,57]
```

## prints {"mode":"beautify"}: code

```
@media (width>=600px) {
  .a {
    transform: translateZ(calc(0% + 1px));
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=600px){.a{transform:translateZ(calc(0% + 1px))}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@media (width>=600px){.a{transform:translateZ(calc(0% + 1px))}}
```

## prints {"mode":"copy"}: code

```
@media (width>=600px){.a{transform:translateZ(calc(0% + 1px))}}
```
