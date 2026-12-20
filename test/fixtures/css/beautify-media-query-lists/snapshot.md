## prints {"mode":"beautify"}: code

```
@media screen and (min-width: 768px), print and (orientation: landscape) {
  a {
    color: red;
  }
}
@media only screen and (min-width: 1000px) and (max-width: 1500px) and (orientation: landscape),
  print and (color),
  (prefers-reduced-motion: reduce) {
  b {
    display: block;
  }
}
@media screen {
  @media (min-width: 30em), (max-width: 60em), (orientation: landscape) {
    c {
      color: blue;
    }
  }
}
@custom-media --Wide screen and (min-width: 768px),
  print and (orientation: landscape);
@media screen and (min-width: 768px), print and (orientation: landscape) {
}
@media screen and (min-width: 768px), print and (orientation: landscape);

```

## prints {"mode":"minify"}: code

```
@media screen and (width>=768px),print and (orientation:landscape){a{color:red}}@media only screen and (1000px<=width<=1500px) and (orientation:landscape),print and (color),(prefers-reduced-motion:reduce){b{display:block}}@media screen{@media (width>=30em),(width<=60em),(orientation:landscape){c{color:blue}}}@custom-media --Wide screen and (width>=768px),print and (orientation:landscape);@media screen and (width>=768px),print and (orientation:landscape);
```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
@media screen and (min-width: 768px),
    print and (orientation: landscape) {
    a {
        color: red;
    }
}
@media only screen and (min-width: 1000px) and (max-width: 1500px) and (orientation: landscape),
    print and (color),
    (prefers-reduced-motion: reduce) {
    b {
        display: block;
    }
}
@media screen {
    @media (min-width: 30em),
        (max-width: 60em),
        (orientation: landscape) {
        c {
            color: blue;
        }
    }
}
@custom-media --Wide screen and (min-width: 768px),
    print and (orientation: landscape);
@media screen and (min-width: 768px),
    print and (orientation: landscape) {
}
@media screen and (min-width: 768px),
    print and (orientation: landscape);

```

## prints {"mode":"minify","source":"input.css"}: code

```
@media screen and (width>=768px),print and (orientation:landscape){a{color:red}}@media only screen and (1000px<=width<=1500px) and (orientation:landscape),print and (color),(prefers-reduced-motion:reduce){b{display:block}}@media screen{@media (width>=30em),(width<=60em),(orientation:landscape){c{color:blue}}}@custom-media --Wide screen and (width>=768px),print and (orientation:landscape);@media screen and (width>=768px),print and (orientation:landscape);
```

## prints {"mode":"copy"}: code

```
@media screen and (min-width:768px),print and (orientation:landscape) { a { color:red; } }
@media only screen and (min-width:1000px) and (max-width:1500px) and (orientation:landscape), print and (color), (prefers-reduced-motion:reduce) { b { display:block; } }
@media screen { @media (min-width:30em), (max-width:60em), (orientation:landscape) { c { color:blue; } } }
@custom-media --Wide screen and (min-width:768px),print and (orientation:landscape);
@media screen and (min-width:768px),print and (orientation:landscape) {}
@media screen and (min-width:768px),print and (orientation:landscape);

```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
@media screen and (min-width: 768px),
  print and (orientation: landscape) {
  a {
    color: red;
  }
}
@media only screen and (min-width: 1000px) and (max-width: 1500px) and (orientation: landscape),
  print and (color),
  (prefers-reduced-motion: reduce) {
  b {
    display: block;
  }
}
@media screen {
  @media (min-width: 30em),
    (max-width: 60em),
    (orientation: landscape) {
    c {
      color: blue;
    }
  }
}
@custom-media --Wide screen and (min-width: 768px),
  print and (orientation: landscape);
@media screen and (min-width: 768px),
  print and (orientation: landscape) {
}
@media screen and (min-width: 768px),
  print and (orientation: landscape);

```

## prints {"mode":"beautify","printWidth":120,"source":"input.css"}: code

```
@media screen and (min-width: 768px), print and (orientation: landscape) {
  a {
    color: red;
  }
}
@media only screen and (min-width: 1000px) and (max-width: 1500px) and (orientation: landscape),
  print and (color),
  (prefers-reduced-motion: reduce) {
  b {
    display: block;
  }
}
@media screen {
  @media (min-width: 30em), (max-width: 60em), (orientation: landscape) {
    c {
      color: blue;
    }
  }
}
@custom-media --Wide screen and (min-width: 768px), print and (orientation: landscape);
@media screen and (min-width: 768px), print and (orientation: landscape) {
}
@media screen and (min-width: 768px), print and (orientation: landscape);

```

## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,28] colon[28,29] dimension[29,34|29,32|32,34]integer right-parenthesis[34,35] comma[35,36] ident[36,41] whitespace[41,42] ident[42,45] whitespace[45,46] left-parenthesis[46,47] ident[47,58] colon[58,59] ident[59,68] right-parenthesis[68,69] whitespace[69,70] left-curly-bracket[70,71] whitespace[71,72] ident[72,73] whitespace[73,74] left-curly-bracket[74,75] whitespace[75,76] ident[76,81] colon[81,82] ident[82,85] semicolon[85,86] whitespace[86,87] right-curly-bracket[87,88] whitespace[88,89] right-curly-bracket[89,90] whitespace[90,91] at-keyword[91,97|92,97] whitespace[97,98] ident[98,102] whitespace[102,103] ident[103,109] whitespace[109,110] ident[110,113] whitespace[113,114] left-parenthesis[114,115] ident[115,124] colon[124,125] dimension[125,131|125,129|129,131]integer right-parenthesis[131,132] whitespace[132,133] ident[133,136] whitespace[136,137] left-parenthesis[137,138] ident[138,147] colon[147,148] dimension[148,154|148,152|152,154]integer right-parenthesis[154,155] whitespace[155,156] ident[156,159] whitespace[159,160] left-parenthesis[160,161] ident[161,172] colon[172,173] ident[173,182] right-parenthesis[182,183] comma[183,184] whitespace[184,185] ident[185,190] whitespace[190,191] ident[191,194] whitespace[194,195] left-parenthesis[195,196] ident[196,201] right-parenthesis[201,202] comma[202,203] whitespace[203,204] left-parenthesis[204,205] ident[205,227] colon[227,228] ident[228,234] right-parenthesis[234,235] whitespace[235,236] left-curly-bracket[236,237] whitespace[237,238] ident[238,239] whitespace[239,240] left-curly-bracket[240,241] whitespace[241,242] ident[242,249] colon[249,250] ident[250,255] semicolon[255,256] whitespace[256,257] right-curly-bracket[257,258] whitespace[258,259] right-curly-bracket[259,260] whitespace[260,261] at-keyword[261,267|262,267] whitespace[267,268] ident[268,274] whitespace[274,275] left-curly-bracket[275,276] whitespace[276,277] at-keyword[277,283|278,283] whitespace[283,284] left-parenthesis[284,285] ident[285,294] colon[294,295] dimension[295,299|295,297|297,299]integer right-parenthesis[299,300] comma[300,301] whitespace[301,302] left-parenthesis[302,303] ident[303,312] colon[312,313] dimension[313,317|313,315|315,317]integer right-parenthesis[317,318] comma[318,319] whitespace[319,320] left-parenthesis[320,321] ident[321,332] colon[332,333] ident[333,342] right-parenthesis[342,343] whitespace[343,344] left-curly-bracket[344,345] whitespace[345,346] ident[346,347] whitespace[347,348] left-curly-bracket[348,349] whitespace[349,350] ident[350,355] colon[355,356] ident[356,360] semicolon[360,361] whitespace[361,362] right-curly-bracket[362,363] whitespace[363,364] right-curly-bracket[364,365] whitespace[365,366] right-curly-bracket[366,367] whitespace[367,368] at-keyword[368,381|369,381] whitespace[381,382] ident[382,388] whitespace[388,389] ident[389,395] whitespace[395,396] ident[396,399] whitespace[399,400] left-parenthesis[400,401] ident[401,410] colon[410,411] dimension[411,416|411,414|414,416]integer right-parenthesis[416,417] comma[417,418] ident[418,423] whitespace[423,424] ident[424,427] whitespace[427,428] left-parenthesis[428,429] ident[429,440] colon[440,441] ident[441,450] right-parenthesis[450,451] semicolon[451,452] whitespace[452,453] at-keyword[453,459|454,459] whitespace[459,460] ident[460,466] whitespace[466,467] ident[467,470] whitespace[470,471] left-parenthesis[471,472] ident[472,481] colon[481,482] dimension[482,487|482,485|485,487]integer right-parenthesis[487,488] comma[488,489] ident[489,494] whitespace[494,495] ident[495,498] whitespace[498,499] left-parenthesis[499,500] ident[500,511] colon[511,512] ident[512,521] right-parenthesis[521,522] whitespace[522,523] left-curly-bracket[523,524] right-curly-bracket[524,525] whitespace[525,526] at-keyword[526,532|527,532] whitespace[532,533] ident[533,539] whitespace[539,540] ident[540,543] whitespace[543,544] left-parenthesis[544,545] ident[545,554] colon[554,555] dimension[555,560|555,558|558,560]integer right-parenthesis[560,561] comma[561,562] ident[562,567] whitespace[567,568] ident[568,571] whitespace[571,572] left-parenthesis[572,573] ident[573,584] colon[584,585] ident[585,594] right-parenthesis[594,595] semicolon[595,596] whitespace[596,597] end=597
```

## parses: tree

```
Stylesheet[0,597]
  rules[0]: AtRule[0,90] name="media" name[1,6] block[70,90]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,17] value="and"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: SimpleBlock[18,35] value="("
      value[0]: Ident[19,28] value="min-width"
      value[1]: Colon[28,29] value=":"
      value[2]: Dimension[29,34] name="px" value=768 integer name[32,34] value[29,32]
    prelude[6]: Comma[35,36] value=","
    prelude[7]: Ident[36,41] value="print"
    prelude[8]: Whitespace[41,42] value=" "
    prelude[9]: Ident[42,45] value="and"
    prelude[10]: Whitespace[45,46] value=" "
    prelude[11]: SimpleBlock[46,69] value="("
      value[0]: Ident[47,58] value="orientation"
      value[1]: Colon[58,59] value=":"
      value[2]: Ident[59,68] value="landscape"
    prelude[12]: Whitespace[69,70] value=" "
    rules: QualifiedRule[72,88] block[74,88]
      prelude[0]: Ident[72,73] value="a"
      prelude[1]: Whitespace[73,74] value=" "
      declarations: Declaration[76,85] name="color" name[76,81] value[82,85]
        value: Ident[82,85] value="red"
  rules[1]: AtRule[91,260] name="media" name[92,97] block[236,260]
    prelude[0]: Whitespace[97,98] value=" "
    prelude[1]: Ident[98,102] value="only"
    prelude[2]: Whitespace[102,103] value=" "
    prelude[3]: Ident[103,109] value="screen"
    prelude[4]: Whitespace[109,110] value=" "
    prelude[5]: Ident[110,113] value="and"
    prelude[6]: Whitespace[113,114] value=" "
    prelude[7]: SimpleBlock[114,132] value="("
      value[0]: Ident[115,124] value="min-width"
      value[1]: Colon[124,125] value=":"
      value[2]: Dimension[125,131] name="px" value=1000 integer name[129,131] value[125,129]
    prelude[8]: Whitespace[132,133] value=" "
    prelude[9]: Ident[133,136] value="and"
    prelude[10]: Whitespace[136,137] value=" "
    prelude[11]: SimpleBlock[137,155] value="("
      value[0]: Ident[138,147] value="max-width"
      value[1]: Colon[147,148] value=":"
      value[2]: Dimension[148,154] name="px" value=1500 integer name[152,154] value[148,152]
    prelude[12]: Whitespace[155,156] value=" "
    prelude[13]: Ident[156,159] value="and"
    prelude[14]: Whitespace[159,160] value=" "
    prelude[15]: SimpleBlock[160,183] value="("
      value[0]: Ident[161,172] value="orientation"
      value[1]: Colon[172,173] value=":"
      value[2]: Ident[173,182] value="landscape"
    prelude[16]: Comma[183,184] value=","
    prelude[17]: Whitespace[184,185] value=" "
    prelude[18]: Ident[185,190] value="print"
    prelude[19]: Whitespace[190,191] value=" "
    prelude[20]: Ident[191,194] value="and"
    prelude[21]: Whitespace[194,195] value=" "
    prelude[22]: SimpleBlock[195,202] value="("
      value: Ident[196,201] value="color"
    prelude[23]: Comma[202,203] value=","
    prelude[24]: Whitespace[203,204] value=" "
    prelude[25]: SimpleBlock[204,235] value="("
      value[0]: Ident[205,227] value="prefers-reduced-motion"
      value[1]: Colon[227,228] value=":"
      value[2]: Ident[228,234] value="reduce"
    prelude[26]: Whitespace[235,236] value=" "
    rules: QualifiedRule[238,258] block[240,258]
      prelude[0]: Ident[238,239] value="b"
      prelude[1]: Whitespace[239,240] value=" "
      declarations: Declaration[242,255] name="display" name[242,249] value[250,255]
        value: Ident[250,255] value="block"
  rules[2]: AtRule[261,367] name="media" name[262,267] block[275,367]
    prelude[0]: Whitespace[267,268] value=" "
    prelude[1]: Ident[268,274] value="screen"
    prelude[2]: Whitespace[274,275] value=" "
    rules: AtRule[277,365] name="media" name[278,283] block[344,365]
      prelude[0]: Whitespace[283,284] value=" "
      prelude[1]: SimpleBlock[284,300] value="("
        value[0]: Ident[285,294] value="min-width"
        value[1]: Colon[294,295] value=":"
        value[2]: Dimension[295,299] name="em" value=30 integer name[297,299] value[295,297]
      prelude[2]: Comma[300,301] value=","
      prelude[3]: Whitespace[301,302] value=" "
      prelude[4]: SimpleBlock[302,318] value="("
        value[0]: Ident[303,312] value="max-width"
        value[1]: Colon[312,313] value=":"
        value[2]: Dimension[313,317] name="em" value=60 integer name[315,317] value[313,315]
      prelude[5]: Comma[318,319] value=","
      prelude[6]: Whitespace[319,320] value=" "
      prelude[7]: SimpleBlock[320,343] value="("
        value[0]: Ident[321,332] value="orientation"
        value[1]: Colon[332,333] value=":"
        value[2]: Ident[333,342] value="landscape"
      prelude[8]: Whitespace[343,344] value=" "
      rules: QualifiedRule[346,363] block[348,363]
        prelude[0]: Ident[346,347] value="c"
        prelude[1]: Whitespace[347,348] value=" "
        declarations: Declaration[350,360] name="color" name[350,355] value[356,360]
          value: Ident[356,360] value="blue"
  rules[3]: AtRule[368,451] name="custom-media" name[369,381]
    prelude[0]: Whitespace[381,382] value=" "
    prelude[1]: Ident[382,388] value="--Wide"
    prelude[2]: Whitespace[388,389] value=" "
    prelude[3]: Ident[389,395] value="screen"
    prelude[4]: Whitespace[395,396] value=" "
    prelude[5]: Ident[396,399] value="and"
    prelude[6]: Whitespace[399,400] value=" "
    prelude[7]: SimpleBlock[400,417] value="("
      value[0]: Ident[401,410] value="min-width"
      value[1]: Colon[410,411] value=":"
      value[2]: Dimension[411,416] name="px" value=768 integer name[414,416] value[411,414]
    prelude[8]: Comma[417,418] value=","
    prelude[9]: Ident[418,423] value="print"
    prelude[10]: Whitespace[423,424] value=" "
    prelude[11]: Ident[424,427] value="and"
    prelude[12]: Whitespace[427,428] value=" "
    prelude[13]: SimpleBlock[428,451] value="("
      value[0]: Ident[429,440] value="orientation"
      value[1]: Colon[440,441] value=":"
      value[2]: Ident[441,450] value="landscape"
  rules[4]: AtRule[453,525] name="media" name[454,459] block[523,525]
    prelude[0]: Whitespace[459,460] value=" "
    prelude[1]: Ident[460,466] value="screen"
    prelude[2]: Whitespace[466,467] value=" "
    prelude[3]: Ident[467,470] value="and"
    prelude[4]: Whitespace[470,471] value=" "
    prelude[5]: SimpleBlock[471,488] value="("
      value[0]: Ident[472,481] value="min-width"
      value[1]: Colon[481,482] value=":"
      value[2]: Dimension[482,487] name="px" value=768 integer name[485,487] value[482,485]
    prelude[6]: Comma[488,489] value=","
    prelude[7]: Ident[489,494] value="print"
    prelude[8]: Whitespace[494,495] value=" "
    prelude[9]: Ident[495,498] value="and"
    prelude[10]: Whitespace[498,499] value=" "
    prelude[11]: SimpleBlock[499,522] value="("
      value[0]: Ident[500,511] value="orientation"
      value[1]: Colon[511,512] value=":"
      value[2]: Ident[512,521] value="landscape"
    prelude[12]: Whitespace[522,523] value=" "
  rules[5]: AtRule[526,595] name="media" name[527,532]
    prelude[0]: Whitespace[532,533] value=" "
    prelude[1]: Ident[533,539] value="screen"
    prelude[2]: Whitespace[539,540] value=" "
    prelude[3]: Ident[540,543] value="and"
    prelude[4]: Whitespace[543,544] value=" "
    prelude[5]: SimpleBlock[544,561] value="("
      value[0]: Ident[545,554] value="min-width"
      value[1]: Colon[554,555] value=":"
      value[2]: Dimension[555,560] name="px" value=768 integer name[558,560] value[555,558]
    prelude[6]: Comma[561,562] value=","
    prelude[7]: Ident[562,567] value="print"
    prelude[8]: Whitespace[567,568] value=" "
    prelude[9]: Ident[568,571] value="and"
    prelude[10]: Whitespace[571,572] value=" "
    prelude[11]: SimpleBlock[572,595] value="("
      value[0]: Ident[573,584] value="orientation"
      value[1]: Colon[584,585] value=":"
      value[2]: Ident[585,594] value="landscape"
```
