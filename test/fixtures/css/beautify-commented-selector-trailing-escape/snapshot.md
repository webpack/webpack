## tokenizes: tokens

```
ident[0,1] comment[1,5|3,3|1,3]/* ident[5,7] left-curly-bracket[7,8] ident[8,13] colon[13,14] ident[14,17] right-curly-bracket[17,18] whitespace[18,19] ident[19,20] comment[20,24|22,22|20,22]/* ident[24,27] left-curly-bracket[27,28] ident[28,33] colon[33,34] ident[34,37] right-curly-bracket[37,38] whitespace[38,39] ident[39,40] comment[40,44|42,42|40,42]/* ident[44,47] whitespace[47,48] left-curly-bracket[48,49] ident[49,54] colon[54,55] ident[55,58] right-curly-bracket[58,59] whitespace[59,60] ident[60,61] comment[61,71|63,69|61,63]/* delim[71,72] ident[72,76] left-curly-bracket[76,77] ident[77,82] colon[82,83] ident[83,86] right-curly-bracket[86,87] whitespace[87,88] ident[88,89] comment[89,93|91,91|89,91]/* hash[93,98|94,98]# comma[98,99] ident[99,100] comment[100,104|102,102|100,102]/* ident[104,108] left-curly-bracket[108,109] ident[109,114] colon[114,115] ident[115,118] right-curly-bracket[118,119] whitespace[119,120] ident[120,121] comment[121,125|123,123|121,123]/* ident[125,128] comment[128,132|130,130|128,130]/* left-curly-bracket[132,133] ident[133,138] colon[138,139] ident[139,142] right-curly-bracket[142,143] whitespace[143,144] ident[144,145] comment[145,149|147,147|145,147]/* ident[149,151] left-curly-bracket[151,152] ident[152,157] colon[157,158] ident[158,161] right-curly-bracket[161,162] whitespace[162,163] at-keyword[163,179|164,179] whitespace[179,180] colon[180,181] ident[181,184] whitespace[184,185] ident[185,186] comment[186,190|188,188|186,188]/* ident[190,194] semicolon[194,195] whitespace[195,196] end=196
```

## parses: tree

```
Stylesheet[0,196]
  rules[0]: QualifiedRule[0,18] block[7,18]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Ident[5,7] value="\n"
    declarations: Declaration[8,17] name="color" name[8,13] value[14,17]
      value: Ident[14,17] value="red"
  rules[1]: QualifiedRule[19,38] block[27,38]
    prelude[0]: Ident[19,20] value="a"
    prelude[1]: Ident[24,27] value="\n"
    declarations: Declaration[28,37] name="color" name[28,33] value[34,37]
      value: Ident[34,37] value="red"
  rules[2]: QualifiedRule[39,59] block[48,59]
    prelude[0]: Ident[39,40] value="a"
    prelude[1]: Ident[44,47] value="\n"
    prelude[2]: Whitespace[47,48] value=" "
    declarations: Declaration[49,58] name="color" name[49,54] value[55,58]
      value: Ident[55,58] value="red"
  rules[3]: QualifiedRule[60,87] block[76,87]
    prelude[0]: Ident[60,61] value="a"
    prelude[1]: Delim[71,72] value="."
    prelude[2]: Ident[72,76] value="a"
    declarations: Declaration[77,86] name="color" name[77,82] value[83,86]
      value: Ident[83,86] value="red"
  rules[4]: QualifiedRule[88,119] block[108,119]
    prelude[0]: Ident[88,89] value="a"
    prelude[1]: Hash[93,98] value="a" id name[94,98]
    prelude[2]: Comma[98,99] value=","
    prelude[3]: Ident[99,100] value="b"
    prelude[4]: Ident[104,108] value="b"
    declarations: Declaration[109,118] name="color" name[109,114] value[115,118]
      value: Ident[115,118] value="red"
  rules[5]: QualifiedRule[120,143] block[132,143]
    prelude[0]: Ident[120,121] value="a"
    prelude[1]: Ident[125,128] value="\n"
    declarations: Declaration[133,142] name="color" name[133,138] value[139,142]
      value: Ident[139,142] value="red"
  rules[6]: QualifiedRule[144,162] block[151,162]
    prelude[0]: Ident[144,145] value="a"
    prelude[1]: Ident[149,151] value=","
    declarations: Declaration[152,161] name="color" name[152,157] value[158,161]
      value: Ident[158,161] value="red"
  rules[7]: AtRule[163,194] name="custom-selector" name[164,179]
    prelude[0]: Whitespace[179,180] value=" "
    prelude[1]: Colon[180,181] value=":"
    prelude[2]: Ident[181,184] value="--x"
    prelude[3]: Whitespace[184,185] value=" "
    prelude[4]: Ident[185,186] value="a"
    prelude[5]: Ident[190,194] value="a"
```

## prints {"mode":"beautify"}: code

```
a/**/\a  {
  color: red;
}
a/**/\a  {
  color: red;
}
a/**/\a  {
  color: red;
}
a/* kept */.\61  {
  color: red;
}
a/**/#\61 ,b/**/\62  {
  color: red;
}
a/**/\a /**/ {
  color: red;
}
a/**/\, {
  color: red;
}
@custom-selector :--x a/**/\61;

```

## prints {"mode":"minify"}: code

```
a/**/\a{color:red}a.a{color:red}a#a,b/**/b{color:red}a/**/\a {color:red}a/**/\,{color:red}@custom-selector :--x a a;
```

## prints {"mode":"copy"}: code

```
a/**/\a{color:red}
a/**/\a {color:red}
a/**/\a  {color:red}
a/* kept */.\61 {color:red}
a/**/#\61 ,b/**/\62 {color:red}
a/**/\a /**/{color:red}
a/**/\,{color:red}
@custom-selector :--x a/**/\61 ;

```
