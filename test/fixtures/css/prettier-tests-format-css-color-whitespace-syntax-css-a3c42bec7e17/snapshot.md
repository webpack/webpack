## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,11] ident[11,16] colon[16,17] whitespace[17,18] function[18,23|18,22] number[23,25]integer whitespace[25,26] number[26,29]integer whitespace[29,30] number[30,32]integer whitespace[32,33] delim[33,34] whitespace[34,35] number[35,38]number right-parenthesis[38,39] semicolon[39,40] whitespace[40,45] ident[45,50] colon[50,51] whitespace[51,52] function[52,57|52,56] number[57,59]integer whitespace[59,60] number[60,63]integer whitespace[63,64] number[64,66]integer whitespace[66,67] delim[67,68] whitespace[68,69] percentage[69,72|69,71]integer right-parenthesis[72,73] semicolon[73,74] whitespace[74,79] ident[79,84] colon[84,85] whitespace[85,86] function[86,90|86,89] number[90,93]integer whitespace[93,94] percentage[94,97|94,96]integer whitespace[97,98] percentage[98,101|98,100]integer whitespace[101,102] delim[102,103] whitespace[103,104] number[104,107]number right-parenthesis[107,108] semicolon[108,109] whitespace[109,114] ident[114,119] colon[119,120] whitespace[120,121] function[121,126|121,125] number[126,129]integer whitespace[129,130] percentage[130,134|130,133]integer whitespace[134,135] percentage[135,138|135,137]integer whitespace[138,139] delim[139,140] whitespace[140,141] number[141,144]number right-parenthesis[144,145] semicolon[145,146] whitespace[146,151] ident[151,156] colon[156,157] whitespace[157,158] function[158,163|158,162] number[163,166]integer whitespace[166,167] percentage[167,171|167,170]integer whitespace[171,172] percentage[172,175|172,174]integer whitespace[175,176] delim[176,177] whitespace[177,178] percentage[178,180|178,179]integer right-parenthesis[180,181] semicolon[181,182] whitespace[182,183] right-curly-bracket[183,184] whitespace[184,185] end=185
```

## parses: tree

```
Stylesheet[0,185]
  rules: QualifiedRule[0,184] block[5,184]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations[0]: Declaration[11,39] name="color" name[11,16] value[18,39]
      value: Function[18,39] name="rgba" name[18,22]
        value[0]: Number[23,25] value=51 integer value[23,25]
        value[1]: Whitespace[25,26] value=" "
        value[2]: Number[26,29] value=170 integer value[26,29]
        value[3]: Whitespace[29,30] value=" "
        value[4]: Number[30,32] value=51 integer value[30,32]
        value[5]: Whitespace[32,33] value=" "
        value[6]: Delim[33,34] value="/"
        value[7]: Whitespace[34,35] value=" "
        value[8]: Number[35,38] value=0.4 value[35,38]
    declarations[1]: Declaration[45,73] name="color" name[45,50] value[52,73]
      value: Function[52,73] name="rgba" name[52,56]
        value[0]: Number[57,59] value=51 integer value[57,59]
        value[1]: Whitespace[59,60] value=" "
        value[2]: Number[60,63] value=170 integer value[60,63]
        value[3]: Whitespace[63,64] value=" "
        value[4]: Number[64,66] value=51 integer value[64,66]
        value[5]: Whitespace[66,67] value=" "
        value[6]: Delim[67,68] value="/"
        value[7]: Whitespace[68,69] value=" "
        value[8]: Percentage[69,72] value=40 integer value[69,71]
    declarations[2]: Declaration[79,108] name="color" name[79,84] value[86,108]
      value: Function[86,108] name="hsl" name[86,89]
        value[0]: Number[90,93] value=270 integer value[90,93]
        value[1]: Whitespace[93,94] value=" "
        value[2]: Percentage[94,97] value=60 integer value[94,96]
        value[3]: Whitespace[97,98] value=" "
        value[4]: Percentage[98,101] value=50 integer value[98,100]
        value[5]: Whitespace[101,102] value=" "
        value[6]: Delim[102,103] value="/"
        value[7]: Whitespace[103,104] value=" "
        value[8]: Number[104,107] value=0.15 value[104,107]
    declarations[3]: Declaration[114,145] name="color" name[114,119] value[121,145]
      value: Function[121,145] name="hsla" name[121,125]
        value[0]: Number[126,129] value=240 integer value[126,129]
        value[1]: Whitespace[129,130] value=" "
        value[2]: Percentage[130,134] value=100 integer value[130,133]
        value[3]: Whitespace[134,135] value=" "
        value[4]: Percentage[135,138] value=50 integer value[135,137]
        value[5]: Whitespace[138,139] value=" "
        value[6]: Delim[139,140] value="/"
        value[7]: Whitespace[140,141] value=" "
        value[8]: Number[141,144] value=0.05 value[141,144]
    declarations[4]: Declaration[151,181] name="color" name[151,156] value[158,181]
      value: Function[158,181] name="hsla" name[158,162]
        value[0]: Number[163,166] value=240 integer value[163,166]
        value[1]: Whitespace[166,167] value=" "
        value[2]: Percentage[167,171] value=100 integer value[167,170]
        value[3]: Whitespace[171,172] value=" "
        value[4]: Percentage[172,175] value=50 integer value[172,174]
        value[5]: Whitespace[175,176] value=" "
        value[6]: Delim[176,177] value="/"
        value[7]: Whitespace[177,178] value=" "
        value[8]: Percentage[178,180] value=5 integer value[178,179]
```

## prints {"mode":"beautify"}: code

```
.foo {
  color: rgba(51 170 51 / 0.4);
  color: rgba(51 170 51 / 40%);
  color: hsl(270 60% 50% / 0.15);
  color: hsla(240 100% 50% / 0.05);
  color: hsla(240 100% 50% / 5%);
}

```

## prints {"mode":"minify"}: code

```
.foo{color:hsl(270 60% 50% / .15);color:#0000ff0d}
```

## prints {"mode":"copy"}: code

```
.foo {
    color: rgba(51 170 51 / 0.4);
    color: rgba(51 170 51 / 40%);
    color: hsl(270 60% 50% / .15);
    color: hsla(240 100% 50% / .05);
    color: hsla(240 100% 50% / 5%);
}

```
