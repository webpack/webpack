## tokenizes: tokens

```
delim[0,1] ident[1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,11] ident[11,21] colon[21,22] function[22,38|22,37] ident[38,40] whitespace[40,41] ident[41,47] whitespace[47,48] ident[48,53] comma[53,54] ident[54,59] comma[59,60] function[60,65|60,64] number[65,66]integer comma[66,67] percentage[67,69|67,68]integer comma[69,70] percentage[70,74|70,73]integer comma[74,75] number[75,77]number right-parenthesis[77,78] right-parenthesis[78,79] semicolon[79,80] whitespace[80,83] ident[83,89] colon[89,90] whitespace[90,91] dimension[91,94|91,92|92,94]integer whitespace[94,100] ident[100,105] whitespace[105,106] function[106,111|106,110] number[111,112]integer comma[112,113] number[113,114]integer comma[114,115] number[115,116]integer comma[116,117] number[117,119]number right-parenthesis[119,120] semicolon[120,121] whitespace[121,124] ident[124,135] colon[135,136] whitespace[136,137] ident[137,142] whitespace[142,144] comma[144,145] whitespace[145,147] ident[147,157] semicolon[157,158] whitespace[158,161] ident[161,166] colon[166,167] whitespace[167,168] function[168,173|168,172] number[173,174]integer comma[174,175] whitespace[175,176] number[176,177]integer comma[177,178] whitespace[178,179] number[179,180]integer comma[180,181] whitespace[181,182] number[182,183]integer right-parenthesis[183,184] semicolon[184,185] whitespace[185,188] ident[188,194] colon[194,195] whitespace[195,196] number[196,197]integer whitespace[197,200] dimension[200,204|200,202|202,204]integer whitespace[204,206] number[206,207]integer whitespace[207,208] dimension[208,213|208,211|211,213]integer semicolon[213,214] whitespace[214,217] ident[217,236] colon[236,237] percentage[237,240|237,239]integer whitespace[240,241] dimension[241,246|241,244|244,246]integer semicolon[246,247] whitespace[247,250] ident[250,265] colon[265,266] whitespace[266,267] ident[267,278] semicolon[278,279] whitespace[279,280] right-curly-bracket[280,281] whitespace[281,282] end=282
```

## parses: tree

```
Stylesheet[0,282]
  rules: QualifiedRule[0,281] block[7,281]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="class"
    prelude[2]: Whitespace[6,7] value=" "
    declarations[0]: Declaration[11,79] name="background" name[11,21] value[22,79]
      value: Function[22,79] name="linear-gradient" name[22,37]
        value[0]: Ident[38,40] value="to"
        value[1]: Whitespace[40,41] value=" "
        value[2]: Ident[41,47] value="bottom"
        value[3]: Whitespace[47,48] value=" "
        value[4]: Ident[48,53] value="right"
        value[5]: Comma[53,54] value=","
        value[6]: Ident[54,59] value="white"
        value[7]: Comma[59,60] value=","
        value[8]: Function[60,78] name="hsla" name[60,64]
          value[0]: Number[65,66] value=0 integer value[65,66]
          value[1]: Comma[66,67] value=","
          value[2]: Percentage[67,69] value=0 integer value[67,68]
          value[3]: Comma[69,70] value=","
          value[4]: Percentage[70,74] value=100 integer value[70,73]
          value[5]: Comma[74,75] value=","
          value[6]: Number[75,77] value=0.8 value[75,77]
    declarations[1]: Declaration[83,120] name="border" name[83,89] value[91,120]
      value[0]: Dimension[91,94] name="px" value=1 integer name[92,94] value[91,92]
      value[1]: Whitespace[94,100] value="      "
      value[2]: Ident[100,105] value="solid"
      value[3]: Whitespace[105,106] value=" "
      value[4]: Function[106,120] name="rgba" name[106,110]
        value[0]: Number[111,112] value=0 integer value[111,112]
        value[1]: Comma[112,113] value=","
        value[2]: Number[113,114] value=0 integer value[113,114]
        value[3]: Comma[114,115] value=","
        value[4]: Number[115,116] value=0 integer value[115,116]
        value[5]: Comma[116,117] value=","
        value[6]: Number[117,119] value=0.3 value[117,119]
    declarations[2]: Declaration[124,157] name="font-family" name[124,135] value[137,157]
      value[0]: Ident[137,142] value="Arial"
      value[1]: Whitespace[142,144] value="  "
      value[2]: Comma[144,145] value=","
      value[3]: Whitespace[145,147] value="  "
      value[4]: Ident[147,157] value="sans-serif"
    declarations[3]: Declaration[161,184] name="color" name[161,166] value[168,184]
      value: Function[168,184] name="rgba" name[168,172]
        value[0]: Number[173,174] value=0 integer value[173,174]
        value[1]: Comma[174,175] value=","
        value[2]: Whitespace[175,176] value=" "
        value[3]: Number[176,177] value=0 integer value[176,177]
        value[4]: Comma[177,178] value=","
        value[5]: Whitespace[178,179] value=" "
        value[6]: Number[179,180] value=0 integer value[179,180]
        value[7]: Comma[180,181] value=","
        value[8]: Whitespace[181,182] value=" "
        value[9]: Number[182,183] value=1 integer value[182,183]
    declarations[4]: Declaration[188,213] name="margin" name[188,194] value[196,213]
      value[0]: Number[196,197] value=0 integer value[196,197]
      value[1]: Whitespace[197,200] value="   "
      value[2]: Dimension[200,204] name="px" value=20 integer name[202,204] value[200,202]
      value[3]: Whitespace[204,206] value="  "
      value[4]: Number[206,207] value=0 integer value[206,207]
      value[5]: Whitespace[207,208] value=" "
      value[6]: Dimension[208,213] name="px" value=-24 integer name[211,213] value[208,211]
    declarations[5]: Declaration[217,246] name="background-position" name[217,236] value[237,246]
      value[0]: Percentage[237,240] value=20 integer value[237,239]
      value[1]: Whitespace[240,241] value=" "
      value[2]: Dimension[241,246] name="px" value=-26 integer name[244,246] value[241,244]
    declarations[6]: Declaration[250,278] name="transform-style" name[250,265] value[267,278]
      value: Ident[267,278] value="preserve-3d"
```

## prints {"mode":"beautify"}: code

```
.class {
  background: linear-gradient(to bottom right, white, hsla(0, 0%, 100%, 0.8));
  border: 1px solid rgba(0, 0, 0, 0.3);
  font-family: Arial, sans-serif;
  color: rgba(0, 0, 0, 1);
  margin: 0 20px 0 -24px;
  background-position: 20% -26px;
  transform-style: preserve-3d;
}

```

## prints {"mode":"minify"}: code

```
.class{color:#000;background:linear-gradient(to bottom right,#fff,hsla(0,0%,100%,.8));background-position:20%-26px;border:1px solid#0000004d;margin:0 20px 0-24px;font-family:Arial,sans-serif;transform-style:preserve-3d}
```

## prints {"mode":"copy"}: code

```
.class {
  background:linear-gradient(to bottom right,white,hsla(0,0%,100%,.8));
  border: 1px      solid rgba(0,0,0,.3);
  font-family: Arial  ,  sans-serif;
  color: rgba(0, 0, 0, 1);
  margin: 0   20px  0 -24px;
  background-position:20% -26px;
  transform-style: preserve-3d;
}

```
