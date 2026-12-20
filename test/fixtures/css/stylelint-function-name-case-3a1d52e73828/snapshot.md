## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] whitespace[18,19] dimension[19,23|19,21|21,23]integer right-parenthesis[23,24] whitespace[24,25] left-curly-bracket[25,26] whitespace[26,27] ident[27,28] whitespace[28,29] left-curly-bracket[29,30] whitespace[30,31] ident[31,36] colon[36,37] whitespace[37,38] function[38,44|38,43] function[44,48|44,47] number[48,49]integer comma[49,50] whitespace[50,51] number[51,52]integer comma[52,53] whitespace[53,54] number[54,55]integer right-parenthesis[55,56] whitespace[56,57] function[57,67|57,66] percentage[67,70|67,69]integer right-parenthesis[70,71] right-parenthesis[71,72] semicolon[72,73] whitespace[73,74] right-curly-bracket[74,75] whitespace[75,76] right-curly-bracket[76,77] end=77
```

## parses: tree

```
Stylesheet[0,77]
  rules: AtRule[0,77] name="media" name[1,6] block[25,77]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,24] value="("
      value[0]: Ident[8,17] value="max-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Whitespace[18,19] value=" "
      value[3]: Dimension[19,23] name="px" value=10 integer name[21,23] value[19,21]
    prelude[2]: Whitespace[24,25] value=" "
    rules: QualifiedRule[27,75] block[29,75]
      prelude[0]: Ident[27,28] value="a"
      prelude[1]: Whitespace[28,29] value=" "
      declarations: Declaration[31,72] name="color" name[31,36] value[38,72]
        value: Function[38,72] name="COLOR" name[38,43]
          value[0]: Function[44,56] name="RGB" name[44,47]
            value[0]: Number[48,49] value=0 integer value[48,49]
            value[1]: Comma[49,50] value=","
            value[2]: Whitespace[50,51] value=" "
            value[3]: Number[51,52] value=0 integer value[51,52]
            value[4]: Comma[52,53] value=","
            value[5]: Whitespace[53,54] value=" "
            value[6]: Number[54,55] value=0 integer value[54,55]
          value[1]: Whitespace[56,57] value=" "
          value[2]: Function[57,71] name="Lightness" name[57,66]
            value: Percentage[67,70] value=50 integer value[67,69]
```

## prints {"mode":"beautify"}: code

```
@media (max-width: 10px) {
  a {
    color: color(rgb(0, 0, 0) lightness(50%));
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width<=10px){a{color:color(#000 lightness(50%))}}
```

## prints {"mode":"copy"}: code

```
@media (max-width: 10px) { a { color: COLOR(RGB(0, 0, 0) Lightness(50%)); } }
```
