## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,9|4,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] delim[16,17] delim[17,18] dimension[18,23|18,21|21,23]integer right-parenthesis[23,24] left-curly-bracket[24,25] ident[25,34] colon[34,35] function[35,47|35,46] dimension[47,50|47,48|48,50]integer comma[50,51] number[51,52]integer comma[52,53] function[53,58|53,57] percentage[58,60|58,59]integer whitespace[60,61] delim[61,62] whitespace[62,63] dimension[63,66|63,64|64,66]integer right-parenthesis[66,67] right-parenthesis[67,68] right-curly-bracket[68,69] right-curly-bracket[69,70] end=70
```

## parses: tree

```
Stylesheet[0,70]
  rules: QualifiedRule[0,70] block[2,70]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: AtRule[3,69] name="media" name[4,9] block[24,69]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: SimpleBlock[10,24] value="("
        value[0]: Ident[11,16] value="width"
        value[1]: Delim[16,17] value=">"
        value[2]: Delim[17,18] value="="
        value[3]: Dimension[18,23] name="px" value=600 integer name[21,23] value[18,21]
      declarations: Declaration[25,68] name="transform" name[25,34] value[35,68]
        value: Function[35,68] name="translate3d" name[35,46]
          value[0]: Dimension[47,50] name="px" value=1 integer name[48,50] value[47,48]
          value[1]: Comma[50,51] value=","
          value[2]: Number[51,52] value=0 integer value[51,52]
          value[3]: Comma[52,53] value=","
          value[4]: Function[53,67] name="calc" name[53,57]
            value[0]: Percentage[58,60] value=0 integer value[58,59]
            value[1]: Whitespace[60,61] value=" "
            value[2]: Delim[61,62] value="+"
            value[3]: Whitespace[62,63] value=" "
            value[4]: Dimension[63,66] name="px" value=2 integer name[64,66] value[63,64]
```

## prints {"mode":"beautify"}: code

```
.p {
  @media (width>=600px) {
    transform: translate3d(1px, 0, calc(0% + 2px));
  }
}

```

## prints {"mode":"minify"}: code

```
.p{@media (width>=600px){transform:translate3d(1px,0,calc(0% + 2px))}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{@media (width>=600px){transform:translate3d(1px,0,calc(0% + 2px))}}
```

## prints {"mode":"copy"}: code

```
.p{@media (width>=600px){transform:translate3d(1px,0,calc(0% + 2px))}}
```
