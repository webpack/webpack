## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] whitespace[18,19] dimension[19,23|19,21|21,23]integer right-parenthesis[23,24] whitespace[24,25] left-curly-bracket[25,26] whitespace[26,27] ident[27,28] whitespace[28,29] left-curly-bracket[29,30] whitespace[30,31] ident[31,36] colon[36,37] whitespace[37,38] function[38,44|38,43] function[44,49|44,48] number[49,50]integer comma[50,51] whitespace[51,52] number[52,53]integer comma[53,54] whitespace[54,55] number[55,56]integer right-parenthesis[56,57] whitespace[57,58] function[58,68|58,67] percentage[68,71|68,70]integer right-parenthesis[71,72] right-parenthesis[72,73] semicolon[73,74] whitespace[74,75] right-curly-bracket[75,76] whitespace[76,77] right-curly-bracket[77,78] end=78
```

## parses: tree

```
Stylesheet[0,78]
  rules: AtRule[0,78] name="media" name[1,6] block[25,78]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,24] value="("
      value[0]: Ident[8,17] value="max-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Whitespace[18,19] value=" "
      value[3]: Dimension[19,23] name="px" value=10 integer name[21,23] value[19,21]
    prelude[2]: Whitespace[24,25] value=" "
    rules: QualifiedRule[27,76] block[29,76]
      prelude[0]: Ident[27,28] value="a"
      prelude[1]: Whitespace[28,29] value=" "
      declarations: Declaration[31,73] name="color" name[31,36] value[38,73]
        value: Function[38,73] name="color" name[38,43]
          value[0]: Function[44,57] name="rgba" name[44,48]
            value[0]: Number[49,50] value=0 integer value[49,50]
            value[1]: Comma[50,51] value=","
            value[2]: Whitespace[51,52] value=" "
            value[3]: Number[52,53] value=0 integer value[52,53]
            value[4]: Comma[53,54] value=","
            value[5]: Whitespace[54,55] value=" "
            value[6]: Number[55,56] value=0 integer value[55,56]
          value[1]: Whitespace[57,58] value=" "
          value[2]: Function[58,72] name="lightness" name[58,67]
            value: Percentage[68,71] value=50 integer value[68,70]
```

## prints {"mode":"beautify"}: code

```
@media (max-width: 10px) {
  a {
    color: color(rgba(0, 0, 0) lightness(50%));
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width<=10px){a{color:color(#000 lightness(50%))}}
```

## prints {"mode":"copy"}: code

```
@media (max-width: 10px) { a { color: color(rgba(0, 0, 0) lightness(50%)); } }
```
