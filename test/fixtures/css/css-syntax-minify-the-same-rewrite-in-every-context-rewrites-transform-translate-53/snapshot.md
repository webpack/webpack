## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,9|4,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] delim[16,17] delim[17,18] dimension[18,23|18,21|21,23]integer right-parenthesis[23,24] left-curly-bracket[24,25] ident[25,34] colon[34,35] function[35,46|35,45] function[46,51|46,50] percentage[51,53|51,52]integer whitespace[53,54] delim[54,55] whitespace[55,56] dimension[56,59|56,57|57,59]integer right-parenthesis[59,60] right-parenthesis[60,61] right-curly-bracket[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: QualifiedRule[0,63] block[2,63]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: AtRule[3,62] name="media" name[4,9] block[24,62]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: SimpleBlock[10,24] value="("
        value[0]: Ident[11,16] value="width"
        value[1]: Delim[16,17] value=">"
        value[2]: Delim[17,18] value="="
        value[3]: Dimension[18,23] name="px" value=600 integer name[21,23] value[18,21]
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
.p {
  @media (width>=600px) {
    transform: translateZ(calc(0% + 1px));
  }
}

```

## prints {"mode":"minify"}: code

```
.p{@media (width>=600px){transform:translateZ(calc(0% + 1px))}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{@media (width>=600px){transform:translateZ(calc(0% + 1px))}}
```

## prints {"mode":"copy"}: code

```
.p{@media (width>=600px){transform:translateZ(calc(0% + 1px))}}
```
