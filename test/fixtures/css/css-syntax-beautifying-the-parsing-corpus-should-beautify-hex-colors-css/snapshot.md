## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] hash[11,18|12,18] semicolon[18,19] whitespace[19,20] ident[20,25] colon[25,26] whitespace[26,27] hash[27,34|28,34]# semicolon[34,35] whitespace[35,36] ident[36,41] colon[41,42] whitespace[42,43] hash[43,50|44,50]# semicolon[50,51] whitespace[51,52] ident[52,57] colon[57,58] whitespace[58,59] hash[59,68|60,68] semicolon[68,69] whitespace[69,70] ident[70,75] colon[75,76] whitespace[76,77] hash[77,86|78,86] semicolon[86,87] whitespace[87,88] ident[88,93] colon[93,94] whitespace[94,95] hash[95,99|96,99] semicolon[99,100] whitespace[100,101] ident[101,106] colon[106,107] whitespace[107,108] hash[108,112|109,112]# semicolon[112,113] whitespace[113,114] ident[114,119] colon[119,120] whitespace[120,121] hash[121,125|122,125]# semicolon[125,126] whitespace[126,127] ident[127,132] colon[132,133] whitespace[133,134] hash[134,139|135,139] semicolon[139,140] whitespace[140,141] ident[141,146] colon[146,147] whitespace[147,148] hash[148,153|149,153]# semicolon[153,154] whitespace[154,155] ident[155,160] colon[160,161] whitespace[161,162] hash[162,167|163,167]# semicolon[167,168] whitespace[168,169] ident[169,174] colon[174,175] whitespace[175,176] hash[176,178|177,178] semicolon[178,179] whitespace[179,180] ident[180,185] colon[185,186] whitespace[186,187] hash[187,190|188,190]# semicolon[190,191] whitespace[191,192] ident[192,197] colon[197,198] whitespace[198,199] hash[199,209|200,209] semicolon[209,210] whitespace[210,211] ident[211,216] colon[216,217] whitespace[217,218] hash[218,222|219,222]# semicolon[222,223] whitespace[223,224] ident[224,229] colon[229,230] whitespace[230,231] hash[231,237|232,237]# semicolon[237,238] whitespace[238,239] right-curly-bracket[239,240] end=240
```

## parses: tree

```
Stylesheet[0,240]
  rules: QualifiedRule[0,240] block[2,240]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,18] name="color" name[4,9] value[11,18]
      value: Hash[11,18] value="000000" name[12,18]
    declarations[1]: Declaration[20,34] name="color" name[20,25] value[27,34]
      value: Hash[27,34] value="ffffff" id name[28,34]
    declarations[2]: Declaration[36,50] name="color" name[36,41] value[43,50]
      value: Hash[43,50] value="FFFFFF" id name[44,50]
    declarations[3]: Declaration[52,68] name="color" name[52,57] value[59,68]
      value: Hash[59,68] value="0000ffcc" name[60,68]
    declarations[4]: Declaration[70,86] name="color" name[70,75] value[77,86]
      value: Hash[77,86] value="0000FFCC" name[78,86]
    declarations[5]: Declaration[88,99] name="color" name[88,93] value[95,99]
      value: Hash[95,99] value="000" name[96,99]
    declarations[6]: Declaration[101,112] name="color" name[101,106] value[108,112]
      value: Hash[108,112] value="fff" id name[109,112]
    declarations[7]: Declaration[114,125] name="color" name[114,119] value[121,125]
      value: Hash[121,125] value="FFF" id name[122,125]
    declarations[8]: Declaration[127,139] name="color" name[127,132] value[134,139]
      value: Hash[134,139] value="0000" name[135,139]
    declarations[9]: Declaration[141,153] name="color" name[141,146] value[148,153]
      value: Hash[148,153] value="ffff" id name[149,153]
    declarations[10]: Declaration[155,167] name="color" name[155,160] value[162,167]
      value: Hash[162,167] value="FFFF" id name[163,167]
    declarations[11]: Declaration[169,178] name="color" name[169,174] value[176,178]
      value: Hash[176,178] value="1" name[177,178]
    declarations[12]: Declaration[180,190] name="color" name[180,185] value[187,190]
      value: Hash[187,190] value="FF" id name[188,190]
    declarations[13]: Declaration[192,209] name="color" name[192,197] value[199,209]
      value: Hash[199,209] value="123456789" name[200,209]
    declarations[14]: Declaration[211,222] name="color" name[211,216] value[218,222]
      value: Hash[218,222] value="abc" id name[219,222]
    declarations[15]: Declaration[224,237] name="color" name[224,229] value[231,237]
      value: Hash[231,237] value="aaa" id name[232,237]
```

## prints {"mode":"beautify"}: code

```
a {
  color: #000000;
  color: #ffffff;
  color: #ffffff;
  color: #0000ffcc;
  color: #0000ffcc;
  color: #000;
  color: #fff;
  color: #fff;
  color: #0000;
  color: #ffff;
  color: #ffff;
  color: #1;
  color: #FF;
  color: #123456789;
  color: #abc;
  color: #aa\61;
}

```

## prints {"mode":"minify"}: code

```
a{color:#1;color:#FF;color:#123456789;color:#abc;color:#aa\61}
```

## prints {"mode":"copy"}: code

```
a {
color: #000000;
color: #ffffff;
color: #FFFFFF;
color: #0000ffcc;
color: #0000FFCC;
color: #000;
color: #fff;
color: #FFF;
color: #0000;
color: #ffff;
color: #FFFF;
color: #1;
color: #FF;
color: #123456789;
color: #abc;
color: #aa\61;
}
```
