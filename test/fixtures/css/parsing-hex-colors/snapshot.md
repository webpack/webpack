## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,10] colon[10,11] whitespace[11,12] hash[12,19|13,19] semicolon[19,20] whitespace[20,22] ident[22,27] colon[27,28] whitespace[28,29] hash[29,36|30,36]# semicolon[36,37] whitespace[37,39] ident[39,44] colon[44,45] whitespace[45,46] hash[46,53|47,53]# semicolon[53,54] whitespace[54,56] ident[56,61] colon[61,62] whitespace[62,63] hash[63,72|64,72] semicolon[72,73] whitespace[73,75] ident[75,80] colon[80,81] whitespace[81,82] hash[82,91|83,91] semicolon[91,92] whitespace[92,94] ident[94,99] colon[99,100] whitespace[100,101] hash[101,105|102,105] semicolon[105,106] whitespace[106,108] ident[108,113] colon[113,114] whitespace[114,115] hash[115,119|116,119]# semicolon[119,120] whitespace[120,122] ident[122,127] colon[127,128] whitespace[128,129] hash[129,133|130,133]# semicolon[133,134] whitespace[134,136] ident[136,141] colon[141,142] whitespace[142,143] hash[143,148|144,148] semicolon[148,149] whitespace[149,151] ident[151,156] colon[156,157] whitespace[157,158] hash[158,163|159,163]# semicolon[163,164] whitespace[164,166] ident[166,171] colon[171,172] whitespace[172,173] hash[173,178|174,178]# semicolon[178,179] whitespace[179,181] ident[181,186] colon[186,187] whitespace[187,188] hash[188,190|189,190] semicolon[190,191] whitespace[191,193] ident[193,198] colon[198,199] whitespace[199,200] hash[200,203|201,203]# semicolon[203,204] whitespace[204,206] ident[206,211] colon[211,212] whitespace[212,213] hash[213,223|214,223] semicolon[223,224] whitespace[224,226] ident[226,231] colon[231,232] whitespace[232,233] hash[233,237|234,237]# semicolon[237,238] whitespace[238,240] ident[240,245] colon[245,246] whitespace[246,247] hash[247,253|248,253]# semicolon[253,254] whitespace[254,255] right-curly-bracket[255,256] whitespace[256,257] end=257
```

## parses: tree

```
Stylesheet[0,257]
  rules: QualifiedRule[0,256] block[2,256]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[5,19] name="color" name[5,10] value[12,19]
      value: Hash[12,19] value="000000" name[13,19]
    declarations[1]: Declaration[22,36] name="color" name[22,27] value[29,36]
      value: Hash[29,36] value="ffffff" id name[30,36]
    declarations[2]: Declaration[39,53] name="color" name[39,44] value[46,53]
      value: Hash[46,53] value="FFFFFF" id name[47,53]
    declarations[3]: Declaration[56,72] name="color" name[56,61] value[63,72]
      value: Hash[63,72] value="0000ffcc" name[64,72]
    declarations[4]: Declaration[75,91] name="color" name[75,80] value[82,91]
      value: Hash[82,91] value="0000FFCC" name[83,91]
    declarations[5]: Declaration[94,105] name="color" name[94,99] value[101,105]
      value: Hash[101,105] value="000" name[102,105]
    declarations[6]: Declaration[108,119] name="color" name[108,113] value[115,119]
      value: Hash[115,119] value="fff" id name[116,119]
    declarations[7]: Declaration[122,133] name="color" name[122,127] value[129,133]
      value: Hash[129,133] value="FFF" id name[130,133]
    declarations[8]: Declaration[136,148] name="color" name[136,141] value[143,148]
      value: Hash[143,148] value="0000" name[144,148]
    declarations[9]: Declaration[151,163] name="color" name[151,156] value[158,163]
      value: Hash[158,163] value="ffff" id name[159,163]
    declarations[10]: Declaration[166,178] name="color" name[166,171] value[173,178]
      value: Hash[173,178] value="FFFF" id name[174,178]
    declarations[11]: Declaration[181,190] name="color" name[181,186] value[188,190]
      value: Hash[188,190] value="1" name[189,190]
    declarations[12]: Declaration[193,203] name="color" name[193,198] value[200,203]
      value: Hash[200,203] value="FF" id name[201,203]
    declarations[13]: Declaration[206,223] name="color" name[206,211] value[213,223]
      value: Hash[213,223] value="123456789" name[214,223]
    declarations[14]: Declaration[226,237] name="color" name[226,231] value[233,237]
      value: Hash[233,237] value="abc" id name[234,237]
    declarations[15]: Declaration[240,253] name="color" name[240,245] value[247,253]
      value: Hash[247,253] value="aaa" id name[248,253]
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
