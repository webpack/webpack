## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] delim[4,5] ident[5,29] right-parenthesis[29,30] whitespace[30,31] ident[31,35] whitespace[35,36] left-curly-bracket[36,37] whitespace[37,38] ident[38,43] colon[43,44] whitespace[44,45] ident[45,48] semicolon[48,49] whitespace[49,50] right-curly-bracket[50,51] whitespace[51,52] colon[52,53] function[53,56|53,55] delim[56,57] ident[57,81] right-parenthesis[81,82] whitespace[82,83] ident[83,87] colon[87,88] function[88,98|88,97] number[98,99]integer right-parenthesis[99,100] whitespace[100,101] left-curly-bracket[101,102] whitespace[102,103] ident[103,108] colon[108,109] whitespace[109,110] ident[110,113] semicolon[113,114] whitespace[114,115] right-curly-bracket[115,116] end=116
```

## parses: tree

```
Stylesheet[0,116]
  rules[0]: QualifiedRule[0,51] block[36,51]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,30] name="is" name[1,3]
      value[0]: Delim[4,5] value="."
      value[1]: Ident[5,29] value="buildResultsSummaryTable"
    prelude[2]: Whitespace[30,31] value=" "
    prelude[3]: Ident[31,35] value="span"
    prelude[4]: Whitespace[35,36] value=" "
    declarations: Declaration[38,48] name="color" name[38,43] value[45,48]
      value: Ident[45,48] value="red"
  rules[1]: QualifiedRule[52,116] block[101,116]
    prelude[0]: Colon[52,53] value=":"
    prelude[1]: Function[53,82] name="is" name[53,55]
      value[0]: Delim[56,57] value="."
      value[1]: Ident[57,81] value="buildResultsSummaryTable"
    prelude[2]: Whitespace[82,83] value=" "
    prelude[3]: Ident[83,87] value="span"
    prelude[4]: Colon[87,88] value=":"
    prelude[5]: Function[88,100] name="nth-child" name[88,97]
      value: Number[98,99] value=2 integer value[98,99]
    prelude[6]: Whitespace[100,101] value=" "
    declarations: Declaration[103,113] name="color" name[103,108] value[110,113]
      value: Ident[110,113] value="red"
```

## prints {"mode":"beautify"}: code

```
:is(.buildResultsSummaryTable) span {
  color: red;
}
:is(.buildResultsSummaryTable) span:nth-child(2) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.buildResultsSummaryTable span,.buildResultsSummaryTable span:nth-child(2){color:red}
```

## prints {"mode":"copy"}: code

```
:is(.buildResultsSummaryTable) span { color: red; } :is(.buildResultsSummaryTable) span:nth-child(2) { color: red; }
```
