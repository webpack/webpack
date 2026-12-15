## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] function[17,22|17,21] number[22,23]integer comma[23,24] whitespace[24,25] number[25,26]integer comma[26,27] whitespace[27,28] number[28,29]integer comma[29,30] whitespace[30,31] number[31,32]integer right-parenthesis[32,33] whitespace[33,34] function[34,44|34,43] percentage[44,47|44,46]integer right-parenthesis[47,48] right-parenthesis[48,49] semicolon[49,50] whitespace[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[2,52]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,49] name="color" name[4,9] value[11,49]
      value: Function[11,49] name="color" name[11,16]
        value[0]: Function[17,33] name="rgba" name[17,21]
          value[0]: Number[22,23] value=0 integer value[22,23]
          value[1]: Comma[23,24] value=","
          value[2]: Whitespace[24,25] value=" "
          value[3]: Number[25,26] value=0 integer value[25,26]
          value[4]: Comma[26,27] value=","
          value[5]: Whitespace[27,28] value=" "
          value[6]: Number[28,29] value=0 integer value[28,29]
          value[7]: Comma[29,30] value=","
          value[8]: Whitespace[30,31] value=" "
          value[9]: Number[31,32] value=0 integer value[31,32]
        value[1]: Whitespace[33,34] value=" "
        value[2]: Function[34,48] name="lightness" name[34,43]
          value: Percentage[44,47] value=50 integer value[44,46]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color(rgba(0, 0, 0, 0) lightness(50%));
}

```

## prints {"mode":"minify"}: code

```
a{color:color(#0000 lightness(50%))}
```

## prints {"mode":"copy"}: code

```
a { color: color(rgba(0, 0, 0, 0) lightness(50%)); }
```
