## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,13] colon[13,14] whitespace[14,15] number[15,20]number semicolon[20,21] whitespace[21,24] ident[24,29] colon[29,30] whitespace[30,31] dimension[31,39|31,37|37,39]number semicolon[39,40] whitespace[40,43] ident[43,49] colon[49,50] whitespace[50,51] dimension[51,59|51,57|57,59]number whitespace[59,60] dimension[60,68|60,66|66,68]number whitespace[68,69] percentage[69,76|69,75]number whitespace[76,77] dimension[77,85|77,83|83,85]number semicolon[85,86] whitespace[86,89] ident[89,98] colon[98,99] whitespace[99,100] function[100,110|100,109] dimension[110,117|110,115|115,117]number comma[117,118] whitespace[118,119] dimension[119,125|119,123|123,125]number right-parenthesis[125,126] semicolon[126,127] whitespace[127,130] ident[130,137] colon[137,138] whitespace[138,139] dimension[139,161|139,159|159,161]number semicolon[161,162] whitespace[162,165] ident[165,176] colon[176,177] whitespace[177,178] number[178,187]number semicolon[187,188] whitespace[188,191] ident[191,192] colon[192,193] whitespace[193,194] number[194,203]number whitespace[203,204] number[204,214]number whitespace[214,215] number[215,224]number whitespace[224,225] number[225,231]number semicolon[231,232] whitespace[232,235] ident[235,236] colon[236,237] whitespace[237,238] dimension[238,250|238,243|243,250]number whitespace[250,251] dimension[251,261|251,256|256,261]number semicolon[261,262] whitespace[262,263] right-curly-bracket[263,264] whitespace[264,265] end=265
```

## parses: tree

```
Stylesheet[0,265]
  rules: QualifiedRule[0,264] block[2,264]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[6,20] name="opacity" name[6,13] value[15,20]
      value: Number[15,20] value=0.5 value[15,20]
    declarations[1]: Declaration[24,39] name="width" name[24,29] value[31,39]
      value: Dimension[31,39] name="em" value=0.5 name[37,39] value[31,37]
    declarations[2]: Declaration[43,85] name="margin" name[43,49] value[51,85]
      value[0]: Dimension[51,59] name="px" value=-0.5 name[57,59] value[51,57]
      value[1]: Whitespace[59,60] value=" "
      value[2]: Dimension[60,68] name="em" value=1.5 name[66,68] value[60,66]
      value[3]: Whitespace[68,69] value=" "
      value[4]: Percentage[69,76] value=0 value[69,75]
      value[5]: Whitespace[76,77] value=" "
      value[6]: Dimension[77,85] name="px" value=100 name[83,85] value[77,83]
    declarations[3]: Declaration[89,126] name="transform" name[89,98] value[100,126]
      value: Function[100,126] name="translate" name[100,109]
        value[0]: Dimension[110,117] name="px" value=1 name[115,117] value[110,115]
        value[1]: Comma[117,118] value=","
        value[2]: Whitespace[118,119] value=" "
        value[3]: Dimension[119,125] name="px" value=-0.5 name[123,125] value[119,123]
    declarations[4]: Declaration[130,161] name="padding" name[130,137] value[139,161]
      value: Dimension[139,161] name="px" value=1.2345678901234567 name[159,161] value[139,159]
    declarations[5]: Declaration[165,187] name="line-height" name[165,176] value[178,187]
      value: Number[178,187] value=100 value[178,187]
    declarations[6]: Declaration[191,231] name="x" name[191,192] value[194,231]
      value[0]: Number[194,203] value=1 value[194,203]
      value[1]: Whitespace[203,204] value=" "
      value[2]: Number[204,214] value=0.0015 value[204,214]
      value[3]: Whitespace[214,215] value=" "
      value[4]: Number[215,224] value=50 value[215,224]
      value[5]: Whitespace[224,225] value=" "
      value[6]: Number[225,231] value=0 value[225,231]
    declarations[7]: Declaration[235,261] name="y" name[235,236] value[238,261]
      value[0]: Dimension[238,250] name="my-unit" value=1.5 name[243,250] value[238,243]
      value[1]: Whitespace[250,251] value=" "
      value[2]: Dimension[251,261] name="px" value=1.5 name[256,261] value[251,256]
```

## prints {"mode":"beautify"}: code

```
a {
  opacity: 0.5;
  width: +0.5em;
  margin: -0.5px 1.5em 0% 1e2px;
  transform: translate(1px, -0.5px);
  padding: 1.234567890123456789px;
  line-height: 1e2;
  x: 1 1.5e-3 +0.5e2 -0;
  y: 1.5my-unit 1.5\70 x;
}

```

## prints {"mode":"minify"}: code

```
a{opacity:.5;x:1 .0015 50 0;y:1.5my-unit 1.5\70 x;width:.5em;margin:-.5px 1.5em 0%100px;padding:1.2345679px;line-height:100;transform:translate(1px,-.5px)}
```

## prints {"mode":"minify","source":"input.css"}: code

```
a{opacity:.5;x:1 .0015 50 0;y:1.5my-unit 1.5\70 x;width:.5em;margin:-.5px 1.5em 0%100px;padding:1.2345679px;line-height:100;transform:translate(1px,-.5px)}
```

## prints {"mode":"copy"}: code

```
a {
  opacity: .5000;
  width: +.5000em;
  margin: -.5000px 1.5000em 0.0000% 1E+002px;
  transform: translate(1.0e0px, -.50px);
  padding: 1.234567890123456789px;
  line-height: 1.0e+0002;
  x: 1.0e-0000 1.500E-003 +.50E+002 -0.000;
  y: 1.500my-unit 1.500\70 x;
}

```
