## tokenizes: tokens

```
ident[0,4] whitespace[4,5] delim[5,6] whitespace[6,7] comment[7,11|9,9|7,9]/* whitespace[11,12] ident[12,16] whitespace[16,17] delim[17,18] ident[18,26] whitespace[26,27] left-curly-bracket[27,28] right-curly-bracket[28,29] whitespace[29,30] ident[30,34] whitespace[34,35] delim[35,36] whitespace[36,37] comment[37,41|39,39|37,39]/* whitespace[41,42] ident[42,46] whitespace[46,47] delim[47,48] ident[48,56] whitespace[56,57] left-curly-bracket[57,58] right-curly-bracket[58,59] whitespace[59,61] delim[61,62] ident[62,70] whitespace[70,71] left-curly-bracket[71,72] whitespace[72,73] ident[73,82] colon[82,83] whitespace[83,84] ident[84,89] semicolon[89,90] whitespace[90,91] right-curly-bracket[91,92] whitespace[92,93] delim[93,94] ident[94,102] whitespace[102,103] left-curly-bracket[103,104] whitespace[104,105] ident[105,114] colon[114,115] whitespace[115,116] ident[116,121] semicolon[121,122] whitespace[122,123] right-curly-bracket[123,124] whitespace[124,125] delim[125,126] ident[126,134] whitespace[134,135] left-curly-bracket[135,136] whitespace[136,137] ident[137,145] colon[145,146] whitespace[146,147] ident[147,154] semicolon[154,155] whitespace[155,156] right-curly-bracket[156,157] whitespace[157,158] delim[158,159] ident[159,167] whitespace[167,168] left-curly-bracket[168,169] whitespace[169,170] ident[170,178] comment[178,184|180,182|178,180]/* colon[184,185] whitespace[185,186] ident[186,193] semicolon[193,194] whitespace[194,195] right-curly-bracket[195,196] whitespace[196,197] end=197
```

## parses: tree

```
Stylesheet[0,197]
  rules[0]: QualifiedRule[0,29] block[27,29]
    prelude[0]: Ident[0,4] value="html"
    prelude[1]: Whitespace[4,5] value=" "
    prelude[2]: Delim[5,6] value=">"
    prelude[3]: Whitespace[6,7] value=" "
    prelude[4]: Whitespace[11,12] value=" "
    prelude[5]: Ident[12,16] value="body"
    prelude[6]: Whitespace[16,17] value=" "
    prelude[7]: Delim[17,18] value="."
    prelude[8]: Ident[18,26] value="selector"
    prelude[9]: Whitespace[26,27] value=" "
  rules[1]: QualifiedRule[30,59] block[57,59]
    prelude[0]: Ident[30,34] value="head"
    prelude[1]: Whitespace[34,35] value=" "
    prelude[2]: Delim[35,36] value="~"
    prelude[3]: Whitespace[36,37] value=" "
    prelude[4]: Whitespace[41,42] value=" "
    prelude[5]: Ident[42,46] value="body"
    prelude[6]: Whitespace[46,47] value=" "
    prelude[7]: Delim[47,48] value="."
    prelude[8]: Ident[48,56] value="selector"
    prelude[9]: Whitespace[56,57] value=" "
  rules[2]: QualifiedRule[61,92] block[71,92]
    prelude[0]: Delim[61,62] value="."
    prelude[1]: Ident[62,70] value="selector"
    prelude[2]: Whitespace[70,71] value=" "
    declarations: Declaration[73,89] name="_property" name[73,82] value[84,89]
      value: Ident[84,89] value="value"
  rules[3]: QualifiedRule[93,124] block[103,124]
    prelude[0]: Delim[93,94] value="."
    prelude[1]: Ident[94,102] value="selector"
    prelude[2]: Whitespace[102,103] value=" "
    declarations: Declaration[105,121] name="-property" name[105,114] value[116,121]
      value: Ident[116,121] value="value"
  rules[4]: QualifiedRule[125,157] block[135,157]
    prelude[0]: Delim[125,126] value="."
    prelude[1]: Ident[126,134] value="selector"
    prelude[2]: Whitespace[134,135] value=" "
    declarations: Declaration[137,154] name="property" name[137,145] value[147,154]
      value: Ident[147,154] value="value\t"
  rules[5]: QualifiedRule[158,196] block[168,196]
    prelude[0]: Delim[158,159] value="."
    prelude[1]: Ident[159,167] value="selector"
    prelude[2]: Whitespace[167,168] value=" "
    declarations: Declaration[170,193] name="property" name[170,178] value[186,193]
      value: Ident[186,193] value="value\t"
```

## prints {"mode":"beautify"}: code

```
html > /**/ body .selector {
}
head ~ /**/ body .selector {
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
  property/*\**/: value\9;
}

```

## prints {"mode":"minify"}: code

```
.selector{_property:value;-property:value;property:value\9}
```

## prints {"mode":"copy"}: code

```
html > /**/ body .selector {}
head ~ /**/ body .selector {}

.selector { _property: value; }
.selector { -property: value; }
.selector { property: value\9; }
.selector { property/*\**/: value\9; }

```
