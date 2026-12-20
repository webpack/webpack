## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,9|4,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] delim[16,17] delim[17,18] dimension[18,23|18,21|21,23]integer right-parenthesis[23,24] left-curly-bracket[24,25] ident[25,34] colon[34,35] function[35,46|35,45] function[46,51|46,50] dimension[51,55|51,52|52,55]integer whitespace[55,56] delim[56,57] whitespace[57,58] percentage[58,60|58,59]integer right-parenthesis[60,61] right-parenthesis[61,62] right-curly-bracket[62,63] right-curly-bracket[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules: QualifiedRule[0,64] block[2,64]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: AtRule[3,63] name="media" name[4,9] block[24,63]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: SimpleBlock[10,24] value="("
        value[0]: Ident[11,16] value="width"
        value[1]: Delim[16,17] value=">"
        value[2]: Delim[17,18] value="="
        value[3]: Dimension[18,23] name="px" value=600 integer name[21,23] value[18,21]
      declarations: Declaration[25,62] name="transform" name[25,34] value[35,62]
        value: Function[35,62] name="translateX" name[35,45]
          value: Function[46,61] name="calc" name[46,50]
            value[0]: Dimension[51,55] name="rem" value=1 integer name[52,55] value[51,52]
            value[1]: Whitespace[55,56] value=" "
            value[2]: Delim[56,57] value="-"
            value[3]: Whitespace[57,58] value=" "
            value[4]: Percentage[58,60] value=0 integer value[58,59]
```

## prints {"mode":"beautify"}: code

```
.p {
  @media (width>=600px) {
    transform: translateX(calc(1rem - 0%));
  }
}

```

## prints {"mode":"minify"}: code

```
.p{@media (width>=600px){transform:translate(1rem)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{@media (width>=600px){transform:translate(1rem)}}
```

## prints {"mode":"copy"}: code

```
.p{@media (width>=600px){transform:translateX(calc(1rem - 0%))}}
```
