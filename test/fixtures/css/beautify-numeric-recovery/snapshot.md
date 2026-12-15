## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,7] colon[7,8] number[8,9]integer delim[9,10] semicolon[10,11] whitespace[11,12] ident[12,13] colon[13,14] number[14,15]integer delim[15,16] ident[16,18] semicolon[18,19] whitespace[19,20] ident[20,21] colon[21,22] number[22,23]integer delim[23,24] ident[24,26] semicolon[26,27] whitespace[27,28] ident[28,29] colon[29,30] number[30,31]integer delim[31,32] ident[32,35] semicolon[35,36] whitespace[36,39] ident[39,40] colon[40,41] number[41,42]integer delim[42,43] ident[43,46] semicolon[46,47] whitespace[47,48] ident[48,49] colon[49,50] number[50,51]integer delim[51,52] ident[52,53] dimension[53,57|53,55|55,57]integer semicolon[57,58] whitespace[58,61] ident[61,67] colon[67,68] function[68,73|68,72] number[73,74]integer delim[74,75] comma[75,76] number[76,77]integer delim[77,78] ident[78,80] right-parenthesis[80,81] semicolon[81,82] whitespace[82,85] ident[85,92] colon[92,93] string[93,99|94,98] whitespace[99,100] string[100,107|101,106] semicolon[107,108] whitespace[108,111] ident[111,117] colon[117,118] string[118,124|119,123] semicolon[124,125] whitespace[125,126] right-curly-bracket[126,127] whitespace[127,128] at-keyword[128,136|129,136] whitespace[136,137] function[137,144|137,143] dimension[144,147|144,146|146,147]number comma[147,148] number[148,149]integer delim[149,150] ident[150,152] right-parenthesis[152,153] semicolon[153,154] whitespace[154,155] ident[155,156] whitespace[156,157] left-curly-bracket[157,158] whitespace[158,159] ident[159,160] colon[160,161] number[161,162]integer comment[162,175|164,173|162,164]/* delim[175,176] semicolon[176,177] whitespace[177,178] ident[178,179] colon[179,180] number[180,183]number delim[183,184] ident[184,186] semicolon[186,187] whitespace[187,188] right-curly-bracket[188,189] whitespace[189,190] end=190
```

## parses: tree

```
Stylesheet[0,190]
  rules[0]: QualifiedRule[0,127] block[2,127]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[6,10] name="a" name[6,7] value[8,10]
      value[0]: Number[8,9] value=1 integer value[8,9]
      value[1]: Delim[9,10] value="."
    declarations[1]: Declaration[12,18] name="a" name[12,13] value[14,18]
      value[0]: Number[14,15] value=1 integer value[14,15]
      value[1]: Delim[15,16] value="."
      value[2]: Ident[16,18] value="e1"
    declarations[2]: Declaration[20,26] name="a" name[20,21] value[22,26]
      value[0]: Number[22,23] value=1 integer value[22,23]
      value[1]: Delim[23,24] value="."
      value[2]: Ident[24,26] value="E1"
    declarations[3]: Declaration[28,35] name="a" name[28,29] value[30,35]
      value[0]: Number[30,31] value=0 integer value[30,31]
      value[1]: Delim[31,32] value="."
      value[2]: Ident[32,35] value="e60"
    declarations[4]: Declaration[39,46] name="a" name[39,40] value[41,46]
      value[0]: Number[41,42] value=1 integer value[41,42]
      value[1]: Delim[42,43] value="."
      value[2]: Ident[43,46] value="foo"
    declarations[5]: Declaration[48,57] name="a" name[48,49] value[50,57]
      value[0]: Number[50,51] value=1 integer value[50,51]
      value[1]: Delim[51,52] value="."
      value[2]: Ident[52,53] value="e"
      value[3]: Dimension[53,57] name="px" value=2 integer name[55,57] value[53,55]
    declarations[6]: Declaration[61,81] name="custom" name[61,67] value[68,81]
      value: Function[68,81] name="func" name[68,72]
        value[0]: Number[73,74] value=1 integer value[73,74]
        value[1]: Delim[74,75] value="."
        value[2]: Comma[75,76] value=","
        value[3]: Number[76,77] value=1 integer value[76,77]
        value[4]: Delim[77,78] value="."
        value[5]: Ident[78,80] value="e1"
    declarations[7]: Declaration[85,107] name="content" name[85,92] value[93,107]
      value[0]: String[93,99] value="1.e1" value[94,98]
      value[1]: Whitespace[99,100] value=" "
      value[2]: String[100,107] value="0.e60" value[101,106]
    declarations[8]: Declaration[111,124] name="--text" name[111,117] value[118,124]
      value: String[118,124] value="1.e1" value[119,123]
  rules[1]: AtRule[128,153] name="unknown" name[129,136]
    prelude[0]: Whitespace[136,137] value=" "
    prelude[1]: Function[137,153] name="future" name[137,143]
      value[0]: Dimension[144,147] name="s" value=0.5 name[146,147] value[144,146]
      value[1]: Comma[147,148] value=","
      value[2]: Number[148,149] value=1 integer value[148,149]
      value[3]: Delim[149,150] value="."
      value[4]: Ident[150,152] value="e1"
  rules[2]: QualifiedRule[155,189] block[157,189]
    prelude[0]: Ident[155,156] value="a"
    prelude[1]: Whitespace[156,157] value=" "
    declarations[0]: Declaration[159,176] name="a" name[159,160] value[161,176]
      value[0]: Number[161,162] value=1 integer value[161,162]
      value[1]: Delim[175,176] value="."
    declarations[1]: Declaration[178,186] name="a" name[178,179] value[180,186]
      value[0]: Number[180,183] value=1 value[180,183]
      value[1]: Delim[183,184] value="."
      value[2]: Ident[184,186] value="e1"
```

## prints {"mode":"beautify"}: code

```
a {
  a: 1.;
  a: 1.e1;
  a: 1.E1;
  a: 0.e60;
  a: 1.foo;
  a: 1.e+2px;
  custom: func(1., 1.e1);
  content: "1.e1" "0.e60";
  --text: "1.e1";
}
@unknown future(.5s, 1.e1);
a {
  a: 1/* barrier */.;
  a: 1.e1;
}

```

## prints {"mode":"minify"}: code

```
a{a:1.E1;a:0.e60;a:1.foo;a:1.e 2px;custom:func(1.,1.e1);content:"1.e1""0.e60";--text:"1.e1"}@unknown future(.5s,1.e1);a{a:1.;a:1.e1}
```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
a {
    a: 1.;
    a: 1.e1;
    a: 1.E1;
    a: 0.e60;
    a: 1.foo;
    a: 1.e+2px;
    custom: func(1., 1.e1);
    content: "1.e1" "0.e60";
    --text: "1.e1";
}
@unknown future(.5s, 1.e1);
a {
    a: 1/* barrier */.;
    a: 1.e1;
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
a{a:1.E1;a:0.e60;a:1.foo;a:1.e 2px;custom:func(1.,1.e1);content:"1.e1""0.e60";--text:"1.e1"}@unknown future(.5s,1.e1);a{a:1.;a:1.e1}
```

## prints {"mode":"copy"}: code

```
a {
  a:1.; a:1.e1; a:1.E1; a:0.e60;
  a:1.foo; a:1.e+2px;
  custom:func(1.,1.e1);
  content:"1.e1" "0.e60";
  --text:"1.e1";
}
@unknown future(.5s,1.e1);
a { a:1/* barrier */.; a:1.0.e1; }

```

## prints {"mode":"beautify","transforms":{"comments":false},"source":"input.css"}: code

```
a {
  a: 1.;
  a: 1.e1;
  a: 1.E1;
  a: 0.e60;
  a: 1.foo;
  a: 1.e+2px;
  custom: func(1., 1.e1);
  content: "1.e1" "0.e60";
  --text: "1.e1";
}
@unknown future(.5s, 1.e1);
a {
  a: 1.;
  a: 1.e1;
}

```
