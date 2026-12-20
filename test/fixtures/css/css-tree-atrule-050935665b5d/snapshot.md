## tokenizes: tokens

```
at-keyword[0,18|1,18] whitespace[18,19] ident[19,26] whitespace[26,27] left-curly-bracket[27,28] percentage[28,30|28,29]integer whitespace[30,31] left-curly-bracket[31,32] ident[32,39] colon[39,40] whitespace[40,41] number[41,43]number right-curly-bracket[43,44] percentage[44,47|44,46]integer whitespace[47,48] left-curly-bracket[48,49] ident[49,56] colon[56,57] whitespace[57,58] number[58,59]integer right-curly-bracket[59,60] percentage[60,64|60,63]integer whitespace[64,65] left-curly-bracket[65,66] ident[66,73] colon[73,74] whitespace[74,75] number[75,77]number right-curly-bracket[77,78] right-curly-bracket[78,79] end=79
```

## parses: tree

```
Stylesheet[0,79]
  rules: AtRule[0,79] name="-webkit-keyframes" name[1,18] block[27,79]
    prelude[0]: Whitespace[18,19] value=" "
    prelude[1]: Ident[19,26] value="pulsate"
    prelude[2]: Whitespace[26,27] value=" "
    rules[0]: QualifiedRule[28,44] block[31,44]
      prelude[0]: Percentage[28,30] value=0 integer value[28,29]
      prelude[1]: Whitespace[30,31] value=" "
      declarations: Declaration[32,43] name="opacity" name[32,39] value[41,43]
        value: Number[41,43] value=0.5 value[41,43]
    rules[1]: QualifiedRule[44,60] block[48,60]
      prelude[0]: Percentage[44,47] value=50 integer value[44,46]
      prelude[1]: Whitespace[47,48] value=" "
      declarations: Declaration[49,59] name="opacity" name[49,56] value[58,59]
        value: Number[58,59] value=1 integer value[58,59]
    rules[2]: QualifiedRule[60,78] block[65,78]
      prelude[0]: Percentage[60,64] value=100 integer value[60,63]
      prelude[1]: Whitespace[64,65] value=" "
      declarations: Declaration[66,77] name="opacity" name[66,73] value[75,77]
        value: Number[75,77] value=0.5 value[75,77]
```

## prints {"mode":"beautify"}: code

```
@-webkit-keyframes pulsate {
  0% {
    opacity: 0.5;
  }
  50% {
    opacity: 1;
  }
  100% {
    opacity: 0.5;
  }
}

```

## prints {"mode":"minify"}: code

```
@-webkit-keyframes pulsate{0%{opacity:.5}50%{opacity:1}to{opacity:.5}}
```

## prints {"mode":"copy"}: code

```
@-webkit-keyframes pulsate {0% {opacity: .5}50% {opacity: 1}100% {opacity: .5}}
```
