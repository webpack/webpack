## tokenizes: tokens

```
at-keyword[0,18|1,18] whitespace[18,19] ident[19,29] whitespace[29,30] left-curly-bracket[30,31] whitespace[31,32] percentage[32,34|32,33]integer whitespace[34,35] left-curly-bracket[35,36] whitespace[36,37] ident[37,40] colon[40,41] whitespace[41,42] number[42,43]integer semicolon[43,44] whitespace[44,45] ident[45,49] colon[49,50] whitespace[50,51] number[51,52]integer semicolon[52,53] whitespace[53,54] right-curly-bracket[54,55] whitespace[55,56] percentage[56,59|56,58]integer whitespace[59,60] left-curly-bracket[60,61] whitespace[61,62] ident[62,65] colon[65,66] whitespace[66,67] dimension[67,71|67,69|69,71]integer semicolon[71,72] whitespace[72,73] right-curly-bracket[73,74] whitespace[74,75] percentage[75,78|75,77]integer comma[78,79] whitespace[79,80] percentage[80,84|80,83]integer whitespace[84,85] left-curly-bracket[85,86] whitespace[86,87] ident[87,90] colon[90,91] whitespace[91,92] dimension[92,97|92,95|95,97]integer semicolon[97,98] whitespace[98,99] ident[99,103] colon[103,104] whitespace[104,105] percentage[105,109|105,108]integer semicolon[109,110] whitespace[110,111] right-curly-bracket[111,112] whitespace[112,113] right-curly-bracket[113,114] end=114
```

## parses: tree

```
Stylesheet[0,114]
  rules: AtRule[0,114] name="-webkit-keyframes" name[1,18] block[30,114]
    prelude[0]: Whitespace[18,19] value=" "
    prelude[1]: Ident[19,29] value="identifier"
    prelude[2]: Whitespace[29,30] value=" "
    rules[0]: QualifiedRule[32,55] block[35,55]
      prelude[0]: Percentage[32,34] value=0 integer value[32,33]
      prelude[1]: Whitespace[34,35] value=" "
      declarations[0]: Declaration[37,43] name="top" name[37,40] value[42,43]
        value: Number[42,43] value=0 integer value[42,43]
      declarations[1]: Declaration[45,52] name="left" name[45,49] value[51,52]
        value: Number[51,52] value=0 integer value[51,52]
    rules[1]: QualifiedRule[56,74] block[60,74]
      prelude[0]: Percentage[56,59] value=30 integer value[56,58]
      prelude[1]: Whitespace[59,60] value=" "
      declarations: Declaration[62,71] name="top" name[62,65] value[67,71]
        value: Dimension[67,71] name="px" value=50 integer name[69,71] value[67,69]
    rules[2]: QualifiedRule[75,112] block[85,112]
      prelude[0]: Percentage[75,78] value=68 integer value[75,77]
      prelude[1]: Comma[78,79] value=","
      prelude[2]: Whitespace[79,80] value=" "
      prelude[3]: Percentage[80,84] value=100 integer value[80,83]
      prelude[4]: Whitespace[84,85] value=" "
      declarations[0]: Declaration[87,97] name="top" name[87,90] value[92,97]
        value: Dimension[92,97] name="px" value=100 integer name[95,97] value[92,95]
      declarations[1]: Declaration[99,109] name="left" name[99,103] value[105,109]
        value: Percentage[105,109] value=100 integer value[105,108]
```

## prints {"mode":"beautify"}: code

```
@-webkit-keyframes identifier {
  0% {
    top: 0;
    left: 0;
  }
  30% {
    top: 50px;
  }
  68%,
  100% {
    top: 100px;
    left: 100%;
  }
}

```

## prints {"mode":"minify"}: code

```
@-webkit-keyframes identifier{0%{top:0;left:0}30%{top:50px}68%,to{top:100px;left:100%}}
```

## prints {"mode":"copy"}: code

```
@-webkit-keyframes identifier { 0% { top: 0; left: 0; } 30% { top: 50px; } 68%, 100% { top: 100px; left: 100%; } }
```
