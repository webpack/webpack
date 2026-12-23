## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,12] colon[12,13] whitespace[13,14] number[14,15]integer delim[15,16] number[16,17]integer whitespace[17,18] left-parenthesis[18,19] number[19,20]integer right-parenthesis[20,21] delim[21,22] number[22,23]integer whitespace[23,24] number[24,25]integer delim[25,26] left-parenthesis[26,27] number[27,28]integer right-parenthesis[28,29] whitespace[29,30] left-parenthesis[30,31] number[31,32]integer right-parenthesis[32,33] delim[33,34] left-parenthesis[34,35] number[35,36]integer right-parenthesis[36,37] semicolon[37,38] whitespace[38,41] ident[41,42] colon[42,43] function[43,49|43,48] number[49,52]number right-parenthesis[52,53] delim[53,54] number[54,55]integer whitespace[55,56] number[56,57]integer delim[57,58] function[58,64|58,63] number[64,67]number right-parenthesis[67,68] whitespace[68,69] function[69,75|69,74] number[75,78]number right-parenthesis[78,79] number[79,81]integer whitespace[81,82] number[82,83]integer delim[83,84] function[84,90|84,89] number[90,93]number right-parenthesis[93,94] semicolon[94,95] whitespace[95,98] ident[98,99] colon[99,100] function[100,105|100,104] dimension[105,110|105,108|108,110]integer comma[110,111] whitespace[111,112] delim[112,113] whitespace[113,114] dimension[114,118|114,116|116,118]integer right-parenthesis[118,119] semicolon[119,120] whitespace[120,123] ident[123,124] colon[124,125] string[125,131|126,130] number[131,133]integer whitespace[133,134] number[134,135]integer delim[135,136] string[136,142|137,141] whitespace[142,143] delim[143,144] left-parenthesis[144,145] number[145,147]integer right-parenthesis[147,148] whitespace[148,149] delim[149,150] comment[150,154|152,152|150,152]/* left-parenthesis[154,155] number[155,157]integer right-parenthesis[157,158] semicolon[158,159] whitespace[159,162] ident[162,163] colon[163,164] dimension[164,168|164,166|166,168]integer delim[168,169] dimension[169,172|169,170|170,172]integer whitespace[172,173] number[173,174]integer number[174,176]integer semicolon[176,177] whitespace[177,180] ident[180,187] colon[187,188] string[188,197|189,196] whitespace[197,198] string[198,205|199,204] semicolon[205,206] whitespace[206,209] ident[209,219] colon[219,220] function[220,224|220,223] string[224,235|225,234] right-parenthesis[235,236] semicolon[236,237] whitespace[237,238] right-curly-bracket[238,239] whitespace[239,240] at-keyword[240,248|241,248] whitespace[248,249] function[249,261|249,260] whitespace[261,262] number[262,263]integer whitespace[263,264] comma[264,265] whitespace[265,266] number[266,267]integer whitespace[267,268] right-parenthesis[268,269] semicolon[269,270] whitespace[270,271] end=271
```

## parses: tree

```
Stylesheet[0,271]
  rules[0]: QualifiedRule[0,239] block[2,239]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[6,37] name="margin" name[6,12] value[14,37]
      value[0]: Number[14,15] value=1 integer value[14,15]
      value[1]: Delim[15,16] value="*"
      value[2]: Number[16,17] value=1 integer value[16,17]
      value[3]: Whitespace[17,18] value=" "
      value[4]: SimpleBlock[18,21] value="("
        value: Number[19,20] value=1 integer value[19,20]
      value[5]: Delim[21,22] value="*"
      value[6]: Number[22,23] value=1 integer value[22,23]
      value[7]: Whitespace[23,24] value=" "
      value[8]: Number[24,25] value=1 integer value[24,25]
      value[9]: Delim[25,26] value="*"
      value[10]: SimpleBlock[26,29] value="("
        value: Number[27,28] value=1 integer value[27,28]
      value[11]: Whitespace[29,30] value=" "
      value[12]: SimpleBlock[30,33] value="("
        value: Number[31,32] value=1 integer value[31,32]
      value[13]: Delim[33,34] value="*"
      value[14]: SimpleBlock[34,37] value="("
        value: Number[35,36] value=1 integer value[35,36]
    declarations[1]: Declaration[41,94] name="x" name[41,42] value[43,94]
      value[0]: Function[43,53] name="round" name[43,48]
        value: Number[49,52] value=1.5 value[49,52]
      value[1]: Delim[53,54] value="/"
      value[2]: Number[54,55] value=2 integer value[54,55]
      value[3]: Whitespace[55,56] value=" "
      value[4]: Number[56,57] value=2 integer value[56,57]
      value[5]: Delim[57,58] value="/"
      value[6]: Function[58,68] name="round" name[58,63]
        value: Number[64,67] value=1.5 value[64,67]
      value[7]: Whitespace[68,69] value=" "
      value[8]: Function[69,79] name="round" name[69,74]
        value: Number[75,78] value=1.5 value[75,78]
      value[9]: Number[79,81] value=2 integer value[79,81]
      value[10]: Whitespace[81,82] value=" "
      value[11]: Number[82,83] value=2 integer value[82,83]
      value[12]: Delim[83,84] value="+"
      value[13]: Function[84,94] name="round" name[84,89]
        value: Number[90,93] value=1.5 value[90,93]
    declarations[2]: Declaration[98,119] name="x" name[98,99] value[100,119]
      value: Function[100,119] name="func" name[100,104]
        value[0]: Dimension[105,110] name="px" value=20 integer name[108,110] value[105,108]
        value[1]: Comma[110,111] value=","
        value[2]: Whitespace[111,112] value=" "
        value[3]: Delim[112,113] value="+"
        value[4]: Whitespace[113,114] value=" "
        value[5]: Dimension[114,118] name="px" value=20 integer name[116,118] value[114,116]
    declarations[3]: Declaration[123,158] name="x" name[123,124] value[125,158]
      value[0]: String[125,131] value="test" value[126,130]
      value[1]: Number[131,133] value=1 integer value[131,133]
      value[2]: Whitespace[133,134] value=" "
      value[3]: Number[134,135] value=1 integer value[134,135]
      value[4]: Delim[135,136] value="-"
      value[5]: String[136,142] value="test" value[137,141]
      value[6]: Whitespace[142,143] value=" "
      value[7]: Delim[143,144] value="-"
      value[8]: SimpleBlock[144,148] value="("
        value: Number[145,147] value=-1 integer value[145,147]
      value[9]: Whitespace[148,149] value=" "
      value[10]: Delim[149,150] value="-"
      value[11]: SimpleBlock[154,158] value="("
        value: Number[155,157] value=-1 integer value[155,157]
    declarations[4]: Declaration[162,176] name="x" name[162,163] value[164,176]
      value[0]: Dimension[164,168] name="px" value=10 integer name[166,168] value[164,166]
      value[1]: Delim[168,169] value="/"
      value[2]: Dimension[169,172] name="px" value=8 integer name[170,172] value[169,170]
      value[3]: Whitespace[172,173] value=" "
      value[4]: Number[173,174] value=1 integer value[173,174]
      value[5]: Number[174,176] value=1 integer value[174,176]
    declarations[5]: Declaration[180,205] name="content" name[180,187] value[188,205]
      value[0]: String[188,197] value="a*b/c+d" value[189,196]
      value[1]: Whitespace[197,198] value=" "
      value[2]: String[198,205] value="x:y,z" value[199,204]
    declarations[6]: Declaration[209,236] name="background" name[209,219] value[220,236]
      value: Function[220,236] name="url" name[220,223]
        value: String[224,235] value="a*b,c.png" value[225,234]
  rules[1]: AtRule[240,269] name="unknown" name[241,248]
    prelude[0]: Whitespace[248,249] value=" "
    prelude[1]: Function[249,269] name="calculation" name[249,260]
      value[0]: Whitespace[261,262] value=" "
      value[1]: Number[262,263] value=1 integer value[262,263]
      value[2]: Whitespace[263,264] value=" "
      value[3]: Comma[264,265] value=","
      value[4]: Whitespace[265,266] value=" "
      value[5]: Number[266,267] value=2 integer value[266,267]
      value[6]: Whitespace[267,268] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 1 * 1 (1) * 1 1 * (1) (1) * (1);
  x: round(1.5) / 2 2 / round(1.5) round(1.5) + 2 2 + round(1.5);
  x: func(+20px, +20px);
  x: "test" +1 1/**/-"test" -/**/(-1) -/**/(-1);
  x: 10px/8px 1 +1;
  content: "a*b/c+d" "x:y,z";
  background: url("a*b,c.png");
}
@unknown calculation(1, 2);

```

## prints {"mode":"minify"}: code

```
a{x:round(1.5)/2 2/round(1.5)round(1.5)2 2+round(1.5);x:func(20px,+ 20px);x:"test"1 1/**/-"test"-/**/(-1)-/**/(-1);x:10px/8px 1 1;content:"a*b/c+d""x:y,z";background:url(a*b,c.png);margin:1*1 (1)*1 1*(1)(1)*(1)}@unknown calculation(1,2);
```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
a {
    margin: 1 * 1 (1) * 1 1 * (1) (1) * (1);
    x: round(1.5) / 2 2 / round(1.5) round(1.5) + 2 2 + round(1.5);
    x: func(+20px, +20px);
    x: "test" +1 1/**/-"test" -/**/(-1) -/**/(-1);
    x: 10px/8px 1 +1;
    content: "a*b/c+d" "x:y,z";
    background: url("a*b,c.png");
}
@unknown calculation(1, 2);

```

## prints {"mode":"minify","source":"input.css"}: code

```
a{x:round(1.5)/2 2/round(1.5)round(1.5)2 2+round(1.5);x:func(20px,+ 20px);x:"test"1 1/**/-"test"-/**/(-1)-/**/(-1);x:10px/8px 1 1;content:"a*b/c+d""x:y,z";background:url(a*b,c.png);margin:1*1 (1)*1 1*(1)(1)*(1)}@unknown calculation(1,2);
```

## prints {"mode":"copy"}: code

```
a {
  margin: 1*1 (1)*1 1*(1) (1)*(1);
  x:round(1.5)/2 2/round(1.5) round(1.5)+2 2+round(1.5);
  x:func(+20px, + 20px);
  x:"test"+1 1-"test" -(-1) -/**/(-1);
  x:10px/8px 1+1;
  content:"a*b/c+d" "x:y,z";
  background:url("a*b,c.png");
}
@unknown calculation( 1 , 2 );

```
