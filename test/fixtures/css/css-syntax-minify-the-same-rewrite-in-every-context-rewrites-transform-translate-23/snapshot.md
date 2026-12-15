## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] delim[13,14] delim[14,15] dimension[15,20|15,18|18,20]integer right-parenthesis[20,21] left-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,34] colon[34,35] function[35,46|35,45] function[46,51|46,50] dimension[51,55|51,52|52,55]integer whitespace[55,56] delim[56,57] whitespace[57,58] percentage[58,60|58,59]integer right-parenthesis[60,61] right-parenthesis[61,62] right-curly-bracket[62,63] right-curly-bracket[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules: AtRule[0,64] name="media" name[1,6] block[21,64]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,21] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Delim[13,14] value=">"
      value[2]: Delim[14,15] value="="
      value[3]: Dimension[15,20] name="px" value=600 integer name[18,20] value[15,18]
    rules: QualifiedRule[22,63] block[24,63]
      prelude[0]: Delim[22,23] value="."
      prelude[1]: Ident[23,24] value="a"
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
@media (width>=600px) {
  .a {
    transform: translateX(calc(1rem - 0%));
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=600px){.a{transform:translate(1rem)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@media (width>=600px){.a{transform:translate(1rem)}}
```

## prints {"mode":"copy"}: code

```
@media (width>=600px){.a{transform:translateX(calc(1rem - 0%))}}
```
