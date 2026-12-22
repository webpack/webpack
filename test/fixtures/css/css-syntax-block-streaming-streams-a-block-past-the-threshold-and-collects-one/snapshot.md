## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] delim[14,15] ident[15,17] delim[17,18] ident[18,20] colon[20,21] ident[21,26] left-curly-bracket[26,27] ident[27,32] colon[32,33] ident[33,36] semicolon[36,37] ident[37,43] colon[43,44] dimension[44,47|44,45|45,47]integer right-curly-bracket[47,48] delim[48,49] ident[49,51] delim[51,52] ident[52,54] colon[54,55] ident[55,60] left-curly-bracket[60,61] ident[61,66] colon[66,67] ident[67,70] semicolon[70,71] ident[71,77] colon[77,78] dimension[78,81|78,79|79,81]integer right-curly-bracket[81,82] delim[82,83] ident[83,85] delim[85,86] ident[86,88] colon[88,89] ident[89,94] left-curly-bracket[94,95] ident[95,100] colon[100,101] ident[101,104] semicolon[104,105] ident[105,111] colon[111,112] dimension[112,115|112,113|113,115]integer right-curly-bracket[115,116] delim[116,117] ident[117,119] delim[119,120] ident[120,122] colon[122,123] ident[123,128] left-curly-bracket[128,129] ident[129,134] colon[134,135] ident[135,138] semicolon[138,139] ident[139,145] colon[145,146] dimension[146,149|146,147|147,149]integer right-curly-bracket[149,150] right-curly-bracket[150,151] end=151
```

## parses: tree

```
Stylesheet[0,151]
  rules: AtRule[0,151] name="media" name[1,6] block[13,151]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules[0]: QualifiedRule[14,48] block[26,48]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,17] value="c0"
      prelude[2]: Delim[17,18] value=">"
      prelude[3]: Ident[18,20] value="d0"
      prelude[4]: Colon[20,21] value=":"
      prelude[5]: Ident[21,26] value="hover"
      declarations[0]: Declaration[27,36] name="color" name[27,32] value[33,36]
        value: Ident[33,36] value="red"
      declarations[1]: Declaration[37,47] name="margin" name[37,43] value[44,47]
        value: Dimension[44,47] name="px" value=1 integer name[45,47] value[44,45]
    rules[1]: QualifiedRule[48,82] block[60,82]
      prelude[0]: Delim[48,49] value="."
      prelude[1]: Ident[49,51] value="c1"
      prelude[2]: Delim[51,52] value=">"
      prelude[3]: Ident[52,54] value="d1"
      prelude[4]: Colon[54,55] value=":"
      prelude[5]: Ident[55,60] value="hover"
      declarations[0]: Declaration[61,70] name="color" name[61,66] value[67,70]
        value: Ident[67,70] value="red"
      declarations[1]: Declaration[71,81] name="margin" name[71,77] value[78,81]
        value: Dimension[78,81] name="px" value=2 integer name[79,81] value[78,79]
    rules[2]: QualifiedRule[82,116] block[94,116]
      prelude[0]: Delim[82,83] value="."
      prelude[1]: Ident[83,85] value="c2"
      prelude[2]: Delim[85,86] value=">"
      prelude[3]: Ident[86,88] value="d2"
      prelude[4]: Colon[88,89] value=":"
      prelude[5]: Ident[89,94] value="hover"
      declarations[0]: Declaration[95,104] name="color" name[95,100] value[101,104]
        value: Ident[101,104] value="red"
      declarations[1]: Declaration[105,115] name="margin" name[105,111] value[112,115]
        value: Dimension[112,115] name="px" value=3 integer name[113,115] value[112,113]
    rules[3]: QualifiedRule[116,150] block[128,150]
      prelude[0]: Delim[116,117] value="."
      prelude[1]: Ident[117,119] value="c3"
      prelude[2]: Delim[119,120] value=">"
      prelude[3]: Ident[120,122] value="d3"
      prelude[4]: Colon[122,123] value=":"
      prelude[5]: Ident[123,128] value="hover"
      declarations[0]: Declaration[129,138] name="color" name[129,134] value[135,138]
        value: Ident[135,138] value="red"
      declarations[1]: Declaration[139,149] name="margin" name[139,145] value[146,149]
        value: Dimension[146,149] name="px" value=4 integer name[147,149] value[146,147]
```

## prints {"mode":"beautify"}: code

```
@media screen {
  .c0 > d0:hover {
    color: red;
    margin: 1px;
  }
  .c1 > d1:hover {
    color: red;
    margin: 2px;
  }
  .c2 > d2:hover {
    color: red;
    margin: 3px;
  }
  .c3 > d3:hover {
    color: red;
    margin: 4px;
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}}
```

## prints {"mode":"copy"}: code

```
@media screen{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}}
```

## prints {"mode":"minify","visit":{"types":["AtRule","QualifiedRule","Declaration"],"fields":["index","rangeOf:block","fieldCount:declarations","fieldCount:rules"]}}: code

```
@media screen{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}}
```

## prints {"mode":"minify","visit":{"types":["AtRule","QualifiedRule","Declaration"],"fields":["index","rangeOf:block","fieldCount:declarations","fieldCount:rules"]}}: visits

```
AtRule[0,151] index=0 rangeOf:block=[13,151] fieldCount:declarations=0 fieldCount:rules=4
QualifiedRule[14,48] index=0 rangeOf:block=[26,48] fieldCount:declarations=2 fieldCount:rules=0
Declaration[27,36] index=0 rangeOf:block=null fieldCount:declarations=0 fieldCount:rules=0
/Declaration
Declaration[37,47] index=1 rangeOf:block=null fieldCount:declarations=0 fieldCount:rules=0
/Declaration
/QualifiedRule
QualifiedRule[48,82] index=1 rangeOf:block=[60,82] fieldCount:declarations=2 fieldCount:rules=0
Declaration[61,70] index=0 rangeOf:block=null fieldCount:declarations=0 fieldCount:rules=0
/Declaration
Declaration[71,81] index=1 rangeOf:block=null fieldCount:declarations=0 fieldCount:rules=0
/Declaration
/QualifiedRule
QualifiedRule[82,116] index=2 rangeOf:block=[94,116] fieldCount:declarations=2 fieldCount:rules=0
Declaration[95,104] index=0 rangeOf:block=null fieldCount:declarations=0 fieldCount:rules=0
/Declaration
Declaration[105,115] index=1 rangeOf:block=null fieldCount:declarations=0 fieldCount:rules=0
/Declaration
/QualifiedRule
QualifiedRule[116,150] index=3 rangeOf:block=[128,150] fieldCount:declarations=2 fieldCount:rules=0
Declaration[129,138] index=0 rangeOf:block=null fieldCount:declarations=0 fieldCount:rules=0
/Declaration
Declaration[139,149] index=1 rangeOf:block=null fieldCount:declarations=0 fieldCount:rules=0
/Declaration
/QualifiedRule
/AtRule
```
