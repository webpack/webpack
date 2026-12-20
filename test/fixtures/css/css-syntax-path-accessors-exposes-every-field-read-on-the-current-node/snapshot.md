## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,16] delim[16,17] ident[17,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] ident[21,28] colon[28,29] whitespace[29,30] ident[30,33] whitespace[33,34] delim[34,35] ident[35,44] semicolon[44,45] whitespace[45,46] ident[46,56] colon[56,57] whitespace[57,58] url[58,68|62,67] whitespace[68,69] function[69,73|69,72] ident[73,76] comma[76,77] whitespace[77,78] function[78,83|78,82] number[83,84]integer whitespace[84,85] delim[85,86] whitespace[86,87] number[87,88]integer right-parenthesis[88,89] right-parenthesis[89,90] semicolon[90,91] whitespace[91,92] right-curly-bracket[92,93] whitespace[93,94] right-curly-bracket[94,95] whitespace[95,96] comment[96,106|98,104|96,98]/* whitespace[106,107] delim[107,108] ident[108,109] whitespace[109,110] left-curly-bracket[110,111] whitespace[111,112] ident[112,116] colon[116,117] whitespace[117,118] left-square-bracket[118,119] ident[119,120] right-square-bracket[120,121] whitespace[121,122] number[122,123]integer semicolon[123,124] whitespace[124,125] right-curly-bracket[125,126] end=126
```

## parses: tree

```
Stylesheet[0,126]
  rules[0]: AtRule[0,95] name="media" name[1,6] block[14,95]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    rules: QualifiedRule[16,93] block[19,93]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      prelude[2]: Whitespace[18,19] value=" "
      declarations[0]: Declaration[21,44] name="color" important name[21,28] value[30,33]
        value: Ident[30,33] value="red"
      declarations[1]: Declaration[46,90] name="background" name[46,56] value[58,90]
        value[0]: Url[58,68] value="x.png" value[62,67]
        value[1]: Whitespace[68,69] value=" "
        value[2]: Function[69,90] name="var" name[69,72]
          value[0]: Ident[73,76] value="--v"
          value[1]: Comma[76,77] value=","
          value[2]: Whitespace[77,78] value=" "
          value[3]: Function[78,89] name="calc" name[78,82]
            value[0]: Number[83,84] value=1 integer value[83,84]
            value[1]: Whitespace[84,85] value=" "
            value[2]: Delim[85,86] value="+"
            value[3]: Whitespace[86,87] value=" "
            value[4]: Number[87,88] value=2 integer value[87,88]
  rules[1]: QualifiedRule[107,126] block[110,126]
    prelude[0]: Delim[107,108] value="."
    prelude[1]: Ident[108,109] value="b"
    prelude[2]: Whitespace[109,110] value=" "
    declarations: Declaration[112,123] name="grid" name[112,116] value[118,123]
      value[0]: SimpleBlock[118,121] value="["
        value: Ident[119,120] value="x"
      value[1]: Whitespace[121,122] value=" "
      value[2]: Number[122,123] value=1 integer value[122,123]
```

## prints {"mode":"beautify"}: code

```
@media screen {
  .a {
    co\6cor: red !important;
    background: url(x.png) var(--v, calc(1 + 2));
  }
} /* note */
.b {
  grid: [x] 1;
}

```

## prints {"mode":"minify"}: code

```
@media screen{.a{color:red!important;background:url(x.png)var(--v,3)}}.b{grid:[x]1}
```

## prints {"visit":{"fixture":"walk"}}: visits

```
["visitors","/Comment","/Function","AtRule","Comment","Declaration","Function","SimpleBlock","Url"]
["AtRule",["name",[],"media"],["rangeOf",[1],[1,6]],["source",[1,6],"media"],["childCount",[],3],["fieldCount",[4],1],["fieldCount",[3],0],["rangeOf",[3],[14,95]],["rangeOf",[3],[14,95]],["range",[],[0,95]],["range",[],[0,95]],[".node",[],{"@":1}],[".parent",[],null]]
["Declaration",["flag",[1],true],["rangeOf",[1],[21,28]],["source",[21,28],"co\\6cor"],["name",[],"color"]]
["Declaration",["flag",[1],false]]
["Url",["rangeOf",[2],[62,67]],["rangeOf",[2],[62,67]]]
["Function",["name",[],"var"],["childCount",[],4]]
["Function",["name",[],"calc"]]
["/Function",["name",[],"calc"]]
["/Function",["name",[],"var"]]
["Comment",["range",[],[96,106]],["range",[],[96,106]],[".parent",[],null]]
["/Comment"]
["Declaration",["flag",[1],false]]
["SimpleBlock",["value",[],"["]]
```

## prints {"mode":"copy"}: code

```
@media screen { .a { co\6cor: red !important; background: url(x.png) var(--v, calc(1 + 2)); } } /* note */ .b { grid: [x] 1; }
```
