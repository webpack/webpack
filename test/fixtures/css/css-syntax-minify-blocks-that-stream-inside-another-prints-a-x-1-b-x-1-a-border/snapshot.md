## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] number[4,5]integer right-curly-bracket[5,6] ident[6,7] left-curly-bracket[7,8] ident[8,9] colon[9,10] number[10,11]integer right-curly-bracket[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,27] colon[27,28] dimension[28,31|28,29|29,31]integer whitespace[31,32] dimension[32,35|32,33|33,35]integer whitespace[35,36] delim[36,37] whitespace[37,38] dimension[38,41|38,39|39,41]integer whitespace[41,42] dimension[42,45|42,43|43,45]integer right-curly-bracket[45,46] ident[46,47] left-curly-bracket[47,48] ident[48,49] colon[49,50] number[50,51]integer right-curly-bracket[51,52] ident[52,53] left-curly-bracket[53,54] ident[54,55] colon[55,56] right-curly-bracket[56,57] ident[57,58] left-curly-bracket[58,59] ident[59,72] colon[72,73] dimension[73,76|73,74|74,76]integer whitespace[76,77] dimension[77,80|77,78|78,80]integer whitespace[80,81] delim[81,82] whitespace[82,83] dimension[83,86|83,84|84,86]integer whitespace[86,87] dimension[87,90|87,88|88,90]integer right-curly-bracket[90,91] ident[91,92] left-curly-bracket[92,93] ident[93,98] colon[98,99] function[99,103|99,102] ident[103,107] whitespace[107,108] ident[108,111] whitespace[111,112] dimension[112,116|112,113|113,116]integer left-curly-bracket[116,117] ident[117,118] colon[118,119] number[119,120]integer right-curly-bracket[120,121] ident[121,122] left-curly-bracket[122,123] ident[123,124] colon[124,125] number[125,126]integer right-curly-bracket[126,127] ident[127,128] left-curly-bracket[128,129] ident[129,142] colon[142,143] dimension[143,146|143,144|144,146]integer whitespace[146,147] dimension[147,150|147,148|148,150]integer whitespace[150,151] delim[151,152] whitespace[152,153] dimension[153,156|153,154|154,156]integer whitespace[156,157] dimension[157,160|157,158|158,160]integer right-curly-bracket[160,161] ident[161,162] left-curly-bracket[162,163] ident[163,164] colon[164,165] number[165,166]integer right-curly-bracket[166,167] ident[167,168] left-curly-bracket[168,169] ident[169,170] colon[170,171] right-curly-bracket[171,172] ident[172,173] left-curly-bracket[173,174] ident[174,187] colon[187,188] dimension[188,191|188,189|189,191]integer whitespace[191,192] dimension[192,195|192,193|193,195]integer whitespace[195,196] delim[196,197] whitespace[197,198] dimension[198,201|198,199|199,201]integer whitespace[201,202] dimension[202,205|202,203|203,205]integer right-curly-bracket[205,206] ident[206,207] left-curly-bracket[207,208] ident[208,213] colon[213,214] function[214,218|214,217] ident[218,222] whitespace[222,223] ident[223,226] whitespace[226,227] dimension[227,230|227,228|228,230]integer end=230
```

## parses: tree

```
Stylesheet[0,230]
  rules[0]: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="x" name[2,3] value[4,5]
      value: Number[4,5] value=1 integer value[4,5]
  rules[1]: QualifiedRule[6,12] block[7,12]
    prelude: Ident[6,7] value="b"
    declarations: Declaration[8,11] name="x" name[8,9] value[10,11]
      value: Number[10,11] value=1 integer value[10,11]
  rules[2]: QualifiedRule[12,46] block[13,46]
    prelude: Ident[12,13] value="a"
    declarations: Declaration[14,45] name="border-radius" name[14,27] value[28,45]
      value[0]: Dimension[28,31] name="px" value=1 integer name[29,31] value[28,29]
      value[1]: Whitespace[31,32] value=" "
      value[2]: Dimension[32,35] name="px" value=2 integer name[33,35] value[32,33]
      value[3]: Whitespace[35,36] value=" "
      value[4]: Delim[36,37] value="/"
      value[5]: Whitespace[37,38] value=" "
      value[6]: Dimension[38,41] name="px" value=3 integer name[39,41] value[38,39]
      value[7]: Whitespace[41,42] value=" "
      value[8]: Dimension[42,45] name="px" value=4 integer name[43,45] value[42,43]
  rules[3]: QualifiedRule[46,52] block[47,52]
    prelude: Ident[46,47] value="a"
    declarations: Declaration[48,51] name="x" name[48,49] value[50,51]
      value: Number[50,51] value=1 integer value[50,51]
  rules[4]: QualifiedRule[52,57] block[53,57]
    prelude: Ident[52,53] value="b"
    declarations: Declaration[54,56] name="x" name[54,55]
  rules[5]: QualifiedRule[57,91] block[58,91]
    prelude: Ident[57,58] value="a"
    declarations: Declaration[59,90] name="border-radius" name[59,72] value[73,90]
      value[0]: Dimension[73,76] name="px" value=1 integer name[74,76] value[73,74]
      value[1]: Whitespace[76,77] value=" "
      value[2]: Dimension[77,80] name="px" value=2 integer name[78,80] value[77,78]
      value[3]: Whitespace[80,81] value=" "
      value[4]: Delim[81,82] value="/"
      value[5]: Whitespace[82,83] value=" "
      value[6]: Dimension[83,86] name="px" value=3 integer name[84,86] value[83,84]
      value[7]: Whitespace[86,87] value=" "
      value[8]: Dimension[87,90] name="px" value=4 integer name[88,90] value[87,88]
  rules[6]: QualifiedRule[91,230] block[92,230]
    prelude: Ident[91,92] value="a"
    declarations: Declaration[93,230] name="color" name[93,98] value[99,230]
      value: Function[99,230] name="rgb" name[99,102]
        value[0]: Ident[103,107] value="from"
        value[1]: Whitespace[107,108] value=" "
        value[2]: Ident[108,111] value="red"
        value[3]: Whitespace[111,112] value=" "
        value[4]: Dimension[112,116] name="dea" value=1 integer name[113,116] value[112,113]
        value[5]: SimpleBlock[116,121] value="{"
          value[0]: Ident[117,118] value="x"
          value[1]: Colon[118,119] value=":"
          value[2]: Number[119,120] value=1 integer value[119,120]
        value[6]: Ident[121,122] value="b"
        value[7]: SimpleBlock[122,127] value="{"
          value[0]: Ident[123,124] value="x"
          value[1]: Colon[124,125] value=":"
          value[2]: Number[125,126] value=1 integer value[125,126]
        value[8]: Ident[127,128] value="a"
        value[9]: SimpleBlock[128,161] value="{"
          value[0]: Ident[129,142] value="border-radius"
          value[1]: Colon[142,143] value=":"
          value[2]: Dimension[143,146] name="px" value=1 integer name[144,146] value[143,144]
          value[3]: Whitespace[146,147] value=" "
          value[4]: Dimension[147,150] name="px" value=2 integer name[148,150] value[147,148]
          value[5]: Whitespace[150,151] value=" "
          value[6]: Delim[151,152] value="/"
          value[7]: Whitespace[152,153] value=" "
          value[8]: Dimension[153,156] name="px" value=3 integer name[154,156] value[153,154]
          value[9]: Whitespace[156,157] value=" "
          value[10]: Dimension[157,160] name="px" value=4 integer name[158,160] value[157,158]
        value[10]: Ident[161,162] value="a"
        value[11]: SimpleBlock[162,167] value="{"
          value[0]: Ident[163,164] value="x"
          value[1]: Colon[164,165] value=":"
          value[2]: Number[165,166] value=1 integer value[165,166]
        value[12]: Ident[167,168] value="b"
        value[13]: SimpleBlock[168,172] value="{"
          value[0]: Ident[169,170] value="x"
          value[1]: Colon[170,171] value=":"
        value[14]: Ident[172,173] value="a"
        value[15]: SimpleBlock[173,206] value="{"
          value[0]: Ident[174,187] value="border-radius"
          value[1]: Colon[187,188] value=":"
          value[2]: Dimension[188,191] name="px" value=1 integer name[189,191] value[188,189]
          value[3]: Whitespace[191,192] value=" "
          value[4]: Dimension[192,195] name="px" value=2 integer name[193,195] value[192,193]
          value[5]: Whitespace[195,196] value=" "
          value[6]: Delim[196,197] value="/"
          value[7]: Whitespace[197,198] value=" "
          value[8]: Dimension[198,201] name="px" value=3 integer name[199,201] value[198,199]
          value[9]: Whitespace[201,202] value=" "
          value[10]: Dimension[202,205] name="px" value=4 integer name[203,205] value[202,203]
        value[16]: Ident[206,207] value="a"
        value[17]: SimpleBlock[207,230] value="{"
          value[0]: Ident[208,213] value="color"
          value[1]: Colon[213,214] value=":"
          value[2]: Function[214,230] name="rgb" name[214,217]
            value[0]: Ident[218,222] value="from"
            value[1]: Whitespace[222,223] value=" "
            value[2]: Ident[223,226] value="red"
            value[3]: Whitespace[226,227] value=" "
            value[4]: Dimension[227,230] name="de" value=1 integer name[228,230] value[227,228]
```

## prints {"mode":"beautify"}: code

```
a {
  x: 1;
}
b {
  x: 1;
}
a {
  border-radius: 1px 2px / 3px 4px;
}
a {
  x: 1;
}
b {
  x: ;
}
a {
  border-radius: 1px 2px / 3px 4px;
}
a {
  color: rgb(
    from red 1dea{
      x: 1;
    }b{
      x: 1;
    }a{
      border-radius: 1px 2px / 3px 4px;
    }a{
      x: 1;
    }b{
      x: ;
    }a{
      border-radius: 1px 2px / 3px 4px;
    }a{
      color: rgb(from red 1de);
    }
  );
}

```

## prints {"mode":"minify"}: code

```
a,b{x:1}a{x:1;color:rgb(from red 1dea{x:1}b{x:1}a{border-radius:1px 2px / 3px 4px}a{x:1}b{x:}a{border-radius:1px 2px / 3px 4px}a{color:rgb(from red 1de)});border-radius:1px 2px/3px 4px}
```

## prints {"environment":{"browsers":["chrome 40"]},"mode":"minify"}: code

```
a,b{x:1}a{x:1;color:rgb(from red 1dea{x:1}b{x:1}a{border-radius:1px 2px / 3px 4px}a{x:1}b{x:}a{border-radius:1px 2px / 3px 4px}a{color:rgb(from red 1de)});border-radius:1px 2px/3px 4px}
```

## prints {"mode":"copy"}: code

```
a{x:1}b{x:1}a{border-radius:1px 2px / 3px 4px}a{x:1}b{x:}a{border-radius:1px 2px / 3px 4px}a{color:rgb(from red 1dea{x:1}b{x:1}a{border-radius:1px 2px / 3px 4px}a{x:1}b{x:}a{border-radius:1px 2px / 3px 4px}a{color:rgb(from red 1de
```
