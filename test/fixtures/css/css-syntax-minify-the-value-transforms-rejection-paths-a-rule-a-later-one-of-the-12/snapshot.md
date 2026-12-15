## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,16|13,15]integer left-curly-bracket[16,17] ident[17,24] colon[24,25] number[25,26]integer right-curly-bracket[26,27] ident[27,29] left-curly-bracket[29,30] ident[30,33] colon[33,34] number[34,35]integer right-curly-bracket[35,36] percentage[36,39|36,38]integer left-curly-bracket[39,40] ident[40,47] colon[47,48] number[48,49]integer semicolon[49,50] ident[50,53] colon[53,54] dimension[54,57|54,55|55,57]integer right-curly-bracket[57,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: AtRule[0,59] name="keyframes" name[1,10] block[12,59]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules[0]: QualifiedRule[13,27] block[16,27]
      prelude: Percentage[13,16] value=50 integer value[13,15]
      declarations: Declaration[17,26] name="opacity" name[17,24] value[25,26]
        value: Number[25,26] value=0 integer value[25,26]
    rules[1]: QualifiedRule[27,36] block[29,36]
      prelude: Ident[27,29] value="to"
      declarations: Declaration[30,35] name="top" name[30,33] value[34,35]
        value: Number[34,35] value=0 integer value[34,35]
    rules[2]: QualifiedRule[36,58] block[39,58]
      prelude: Percentage[36,39] value=50 integer value[36,38]
      declarations[0]: Declaration[40,49] name="opacity" name[40,47] value[48,49]
        value: Number[48,49] value=1 integer value[48,49]
      declarations[1]: Declaration[50,57] name="top" name[50,53] value[54,57]
        value: Dimension[54,57] name="px" value=1 integer name[55,57] value[54,55]
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  50% {
    opacity: 0;
  }
  to {
    top: 0;
  }
  50% {
    opacity: 1;
    top: 1px;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{50%{opacity:0}to{top:0}50%{opacity:1;top:1px}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{50%{opacity:0}to{top:0}50%{opacity:1;top:1px}}
```
