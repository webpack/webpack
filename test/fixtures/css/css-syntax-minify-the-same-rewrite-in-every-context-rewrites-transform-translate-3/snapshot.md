## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] delim[13,14] delim[14,15] dimension[15,20|15,18|18,20]integer right-parenthesis[20,21] left-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,34] colon[34,35] function[35,45|35,44] dimension[45,48|45,46|46,48]integer comma[48,49] dimension[49,53|49,51|51,53]integer right-parenthesis[53,54] right-curly-bracket[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: AtRule[0,56] name="media" name[1,6] block[21,56]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,21] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Delim[13,14] value=">"
      value[2]: Delim[14,15] value="="
      value[3]: Dimension[15,20] name="px" value=600 integer name[18,20] value[15,18]
    rules: QualifiedRule[22,55] block[24,55]
      prelude[0]: Delim[22,23] value="."
      prelude[1]: Ident[23,24] value="a"
      declarations: Declaration[25,54] name="transform" name[25,34] value[35,54]
        value: Function[35,54] name="translate" name[35,44]
          value[0]: Dimension[45,48] name="px" value=1 integer name[46,48] value[45,46]
          value[1]: Comma[48,49] value=","
          value[2]: Dimension[49,53] name="vw" value=-2 integer name[51,53] value[49,51]
```

## prints {"mode":"beautify"}: code

```
@media (width>=600px) {
  .a {
    transform: translate(1px, -2vw);
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=600px){.a{transform:translate(1px,-2vw)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@media (width>=600px){.a{transform:translate(1px,-2vw)}}
```

## prints {"mode":"copy"}: code

```
@media (width>=600px){.a{transform:translate(1px,-2vw)}}
```
