## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] dimension[9,12|9,10|10,12]integer comment[12,16|14,14|12,14]/* delim[16,17] comment[17,21|19,19|17,19]/* dimension[21,24|21,22|22,24]integer right-parenthesis[24,25] semicolon[25,26] ident[26,27] colon[27,28] function[28,33|28,32] dimension[33,36|33,34|34,36]integer whitespace[36,37] delim[37,38] comment[38,42|40,40|38,40]/* dimension[42,45|42,43|43,45]integer right-parenthesis[45,46] semicolon[46,47] ident[47,48] colon[48,49] function[49,51|49,50] ident[51,52] comment[52,56|54,54|52,54]/* delim[56,57] comment[57,61|59,59|57,59]/* number[61,62]integer right-parenthesis[62,63] semicolon[63,64] ident[64,67] colon[67,68] number[68,69]integer comment[69,73|71,71|69,71]/* delim[73,74] comment[74,78|76,76|74,76]/* number[78,79]integer semicolon[79,80] ident[80,83] colon[83,84] number[84,85]integer whitespace[85,86] delim[86,87] comment[87,91|89,89|87,89]/* number[91,92]integer semicolon[92,93] ident[93,96] colon[96,97] ident[97,98] comment[98,102|100,100|98,100]/* delim[102,103] comment[103,107|105,105|103,105]/* number[107,108]integer semicolon[108,109] ident[109,112] colon[112,113] function[113,118|113,117] dimension[118,121|118,119|119,121]integer whitespace[121,122] delim[122,123] comment[123,127|125,125|123,125]/* whitespace[127,128] dimension[128,131|128,129|129,131]integer right-parenthesis[131,132] semicolon[132,133] ident[133,136] colon[136,137] ident[137,138] comment[138,142|140,140|138,140]/* whitespace[142,143] delim[143,144] comment[144,148|146,146|144,146]/* whitespace[148,149] number[149,150]integer right-curly-bracket[150,151] whitespace[151,152] end=152
```

## parses: tree

```
Stylesheet[0,152]
  rules: QualifiedRule[0,151] block[1,151]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,25] name="b" name[2,3] value[4,25]
      value: Function[4,25] name="calc" name[4,8]
        value[0]: Dimension[9,12] name="px" value=1 integer name[10,12] value[9,10]
        value[1]: Delim[16,17] value="+"
        value[2]: Dimension[21,24] name="px" value=2 integer name[22,24] value[21,22]
    declarations[1]: Declaration[26,46] name="c" name[26,27] value[28,46]
      value: Function[28,46] name="calc" name[28,32]
        value[0]: Dimension[33,36] name="px" value=1 integer name[34,36] value[33,34]
        value[1]: Whitespace[36,37] value=" "
        value[2]: Delim[37,38] value="+"
        value[3]: Dimension[42,45] name="px" value=2 integer name[43,45] value[42,43]
    declarations[2]: Declaration[47,63] name="d" name[47,48] value[49,63]
      value: Function[49,63] name="x" name[49,50]
        value[0]: Ident[51,52] value="a"
        value[1]: Delim[56,57] value="-"
        value[2]: Number[61,62] value=1 integer value[61,62]
    declarations[3]: Declaration[64,79] name="--e" name[64,67] value[68,79]
      value[0]: Number[68,69] value=1 integer value[68,69]
      value[1]: Delim[73,74] value="+"
      value[2]: Number[78,79] value=2 integer value[78,79]
    declarations[4]: Declaration[80,92] name="--f" name[80,83] value[84,92]
      value[0]: Number[84,85] value=1 integer value[84,85]
      value[1]: Whitespace[85,86] value=" "
      value[2]: Delim[86,87] value="+"
      value[3]: Number[91,92] value=2 integer value[91,92]
    declarations[5]: Declaration[93,108] name="--g" name[93,96] value[97,108]
      value[0]: Ident[97,98] value="a"
      value[1]: Delim[102,103] value="-"
      value[2]: Number[107,108] value=1 integer value[107,108]
    declarations[6]: Declaration[109,132] name="--h" name[109,112] value[113,132]
      value: Function[113,132] name="calc" name[113,117]
        value[0]: Dimension[118,121] name="px" value=1 integer name[119,121] value[118,119]
        value[1]: Whitespace[121,122] value=" "
        value[2]: Delim[122,123] value="+"
        value[3]: Whitespace[127,128] value=" "
        value[4]: Dimension[128,131] name="px" value=2 integer name[129,131] value[128,129]
    declarations[7]: Declaration[133,150] name="--i" name[133,136] value[137,150]
      value[0]: Ident[137,138] value="a"
      value[1]: Whitespace[142,143] value=" "
      value[2]: Delim[143,144] value="-"
      value[3]: Whitespace[148,149] value=" "
      value[4]: Number[149,150] value=1 integer value[149,150]
```

## prints {"mode":"beautify"}: code

```
a {
  b: calc(1px/**/+/**/2px);
  c: calc(1px +/**/2px);
  d: x(a/**/-/**/1);
  --e: 1/**/+/**/2;
  --f: 1 +/**/2;
  --g: a/**/-/**/1;
  --h: calc(1px +/**/ 2px);
  --i: a/**/ -/**/ 1;
}

```

## prints {"mode":"minify"}: code

```
a{b:calc(1px+/**/2px);c:calc(1px +/**/2px);d:x(a/**/-/**/1);--e:1+/**/2;--f:1 +/**/2;--g:a/**/-/**/1;--h:calc(1px + 2px);--i:a - 1}
```

## prints {"mode":"copy"}: code

```
a{b:calc(1px/**/+/**/2px);c:calc(1px +/**/2px);d:x(a/**/-/**/1);--e:1/**/+/**/2;--f:1 +/**/2;--g:a/**/-/**/1;--h:calc(1px +/**/ 2px);--i:a/**/ -/**/ 1}

```
