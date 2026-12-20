## tokenizes: tokens

```
ident[0,4] whitespace[4,5] delim[5,6] whitespace[6,7] ident[7,11] whitespace[11,12] delim[12,13] ident[13,21] whitespace[21,22] left-curly-bracket[22,23] whitespace[23,24] right-curly-bracket[24,25] ident[25,29] whitespace[29,30] delim[30,31] whitespace[31,32] ident[32,36] whitespace[36,37] delim[37,38] ident[38,46] whitespace[46,47] left-curly-bracket[47,48] whitespace[48,49] right-curly-bracket[49,50] delim[50,51] ident[51,59] whitespace[59,60] left-curly-bracket[60,61] whitespace[61,62] ident[62,71] colon[71,72] whitespace[72,73] ident[73,78] semicolon[78,79] whitespace[79,80] right-curly-bracket[80,81] delim[81,82] ident[82,90] whitespace[90,91] left-curly-bracket[91,92] whitespace[92,93] ident[93,102] colon[102,103] whitespace[103,104] ident[104,109] semicolon[109,110] whitespace[110,111] right-curly-bracket[111,112] delim[112,113] ident[113,121] whitespace[121,122] left-curly-bracket[122,123] whitespace[123,124] ident[124,132] colon[132,133] whitespace[133,134] ident[134,141] semicolon[141,142] whitespace[142,143] right-curly-bracket[143,144] delim[144,145] ident[145,153] whitespace[153,154] left-curly-bracket[154,155] whitespace[155,156] ident[156,164] colon[164,165] whitespace[165,166] ident[166,173] semicolon[173,174] whitespace[174,175] right-curly-bracket[175,176] end=176
```

## parses: tree

```
Stylesheet[0,176]
  rules[0]: QualifiedRule[0,25] block[22,25]
    prelude[0]: Ident[0,4] value="html"
    prelude[1]: Whitespace[4,5] value=" "
    prelude[2]: Delim[5,6] value=">"
    prelude[3]: Whitespace[6,7] value=" "
    prelude[4]: Ident[7,11] value="body"
    prelude[5]: Whitespace[11,12] value=" "
    prelude[6]: Delim[12,13] value="."
    prelude[7]: Ident[13,21] value="selector"
    prelude[8]: Whitespace[21,22] value=" "
  rules[1]: QualifiedRule[25,50] block[47,50]
    prelude[0]: Ident[25,29] value="head"
    prelude[1]: Whitespace[29,30] value=" "
    prelude[2]: Delim[30,31] value="~"
    prelude[3]: Whitespace[31,32] value=" "
    prelude[4]: Ident[32,36] value="body"
    prelude[5]: Whitespace[36,37] value=" "
    prelude[6]: Delim[37,38] value="."
    prelude[7]: Ident[38,46] value="selector"
    prelude[8]: Whitespace[46,47] value=" "
  rules[2]: QualifiedRule[50,81] block[60,81]
    prelude[0]: Delim[50,51] value="."
    prelude[1]: Ident[51,59] value="selector"
    prelude[2]: Whitespace[59,60] value=" "
    declarations: Declaration[62,78] name="_property" name[62,71] value[73,78]
      value: Ident[73,78] value="value"
  rules[3]: QualifiedRule[81,112] block[91,112]
    prelude[0]: Delim[81,82] value="."
    prelude[1]: Ident[82,90] value="selector"
    prelude[2]: Whitespace[90,91] value=" "
    declarations: Declaration[93,109] name="-property" name[93,102] value[104,109]
      value: Ident[104,109] value="value"
  rules[4]: QualifiedRule[112,144] block[122,144]
    prelude[0]: Delim[112,113] value="."
    prelude[1]: Ident[113,121] value="selector"
    prelude[2]: Whitespace[121,122] value=" "
    declarations: Declaration[124,141] name="property" name[124,132] value[134,141]
      value: Ident[134,141] value="value\t"
  rules[5]: QualifiedRule[144,176] block[154,176]
    prelude[0]: Delim[144,145] value="."
    prelude[1]: Ident[145,153] value="selector"
    prelude[2]: Whitespace[153,154] value=" "
    declarations: Declaration[156,173] name="property" name[156,164] value[166,173]
      value: Ident[166,173] value="value\t"
```

## prints {"mode":"beautify"}: code

```
html > body .selector {
}
head ~ body .selector {
}
.selector {
  _property: value;
}
.selector {
  -property: value;
}
.selector {
  property: value\9;
}
.selector {
  property: value\9;
}

```

## prints {"mode":"minify"}: code

```
.selector{_property:value;-property:value;property:value\9}
```

## prints {"mode":"copy"}: code

```
html > body .selector {
}head ~ body .selector {
}.selector {
_property: value;
}.selector {
-property: value;
}.selector {
property: value\9;
}.selector {
property: value\9;
}
```
