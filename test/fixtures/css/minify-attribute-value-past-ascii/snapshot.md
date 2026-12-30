## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] string[6,9|7,8] right-square-bracket[9,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,14] ident[14,19] colon[19,20] whitespace[20,21] ident[21,24] semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] whitespace[27,29] left-square-bracket[29,30] ident[30,34] delim[34,35] string[35,39|36,38] right-square-bracket[39,40] whitespace[40,41] left-curly-bracket[41,42] whitespace[42,44] ident[44,49] colon[49,50] whitespace[50,51] ident[51,55] semicolon[55,56] whitespace[56,57] right-curly-bracket[57,58] whitespace[58,60] left-square-bracket[60,61] ident[61,65] delim[65,66] string[66,71|67,70] right-square-bracket[71,72] whitespace[72,73] left-curly-bracket[73,74] whitespace[74,76] ident[76,81] colon[81,82] whitespace[82,83] ident[83,88] semicolon[88,89] whitespace[89,90] right-curly-bracket[90,91] whitespace[91,92] end=92
```

## parses: tree

```
Stylesheet[0,92]
  rules[0]: QualifiedRule[0,27] block[11,27]
    prelude[0]: SimpleBlock[0,10] value="["
      value[0]: Ident[1,5] value="lang"
      value[1]: Delim[5,6] value="="
      value[2]: String[6,9] value="é" value[7,8]
    prelude[1]: Whitespace[10,11] value=" "
    declarations: Declaration[14,24] name="color" name[14,19] value[21,24]
      value: Ident[21,24] value="red"
  rules[1]: QualifiedRule[29,58] block[41,58]
    prelude[0]: SimpleBlock[29,40] value="["
      value[0]: Ident[30,34] value="lang"
      value[1]: Delim[34,35] value="="
      value[2]: String[35,39] value="-é" value[36,38]
    prelude[1]: Whitespace[40,41] value=" "
    declarations: Declaration[44,55] name="color" name[44,49] value[51,55]
      value: Ident[51,55] value="blue"
  rules[2]: QualifiedRule[60,91] block[73,91]
    prelude[0]: SimpleBlock[60,72] value="["
      value[0]: Ident[61,65] value="lang"
      value[1]: Delim[65,66] value="="
      value[2]: String[66,71] value="é e" value[67,70]
    prelude[1]: Whitespace[72,73] value=" "
    declarations: Declaration[76,88] name="color" name[76,81] value[83,88]
      value: Ident[83,88] value="green"
```

## prints {"mode":"beautify"}: code

```
[lang="é"] {
  color: red;
}

[lang="-é"] {
  color: blue;
}

[lang="é e"] {
  color: green;
}

```

## prints {"mode":"minify"}: code

```
[lang=é]{color:red}[lang=-é]{color:blue}[lang="é e"]{color:green}
```

## prints {"mode":"copy"}: code

```
[lang="é"] {
	color: red;
}

[lang="-é"] {
	color: blue;
}

[lang="é e"] {
	color: green;
}

```
