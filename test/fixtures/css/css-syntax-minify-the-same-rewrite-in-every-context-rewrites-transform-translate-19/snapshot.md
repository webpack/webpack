## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,9|4,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] delim[16,17] delim[17,18] dimension[18,23|18,21|21,23]integer right-parenthesis[23,24] left-curly-bracket[24,25] ident[25,34] colon[34,35] function[35,45|35,44] dimension[45,48|45,46|46,48]integer comma[48,49] dimension[49,53|49,51|51,53]integer right-parenthesis[53,54] right-curly-bracket[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[2,56]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: AtRule[3,55] name="media" name[4,9] block[24,55]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: SimpleBlock[10,24] value="("
        value[0]: Ident[11,16] value="width"
        value[1]: Delim[16,17] value=">"
        value[2]: Delim[17,18] value="="
        value[3]: Dimension[18,23] name="px" value=600 integer name[21,23] value[18,21]
      declarations: Declaration[25,54] name="transform" name[25,34] value[35,54]
        value: Function[35,54] name="translate" name[35,44]
          value[0]: Dimension[45,48] name="px" value=1 integer name[46,48] value[45,46]
          value[1]: Comma[48,49] value=","
          value[2]: Dimension[49,53] name="vw" value=-2 integer name[51,53] value[49,51]
```

## prints {"mode":"beautify"}: code

```
.p {
  @media (width>=600px) {
    transform: translate(1px, -2vw);
  }
}

```

## prints {"mode":"minify"}: code

```
.p{@media (width>=600px){transform:translate(1px,-2vw)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{@media (width>=600px){transform:translate(1px,-2vw)}}
```

## prints {"mode":"copy"}: code

```
.p{@media (width>=600px){transform:translate(1px,-2vw)}}
```
