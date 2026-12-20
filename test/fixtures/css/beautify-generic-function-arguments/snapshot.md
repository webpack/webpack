## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] function[11,16|11,15] dimension[16,19|16,17|17,19]integer comma[19,20] dimension[20,23|20,21|21,23]integer comma[23,24] dimension[24,27|24,25|25,27]integer comma[27,28] function[28,33|28,32] dimension[33,36|33,34|34,36]integer comma[36,37] dimension[37,40|37,38|38,40]integer comma[40,41] dimension[41,44|41,42|42,44]integer comma[44,45] function[45,50|45,49] dimension[50,53|50,51|51,53]integer comma[53,54] dimension[54,57|54,55|55,57]integer comma[57,58] dimension[58,61|58,59|59,61]integer right-parenthesis[61,62] right-parenthesis[62,63] right-parenthesis[63,64] semicolon[64,65] whitespace[65,66] ident[66,72] colon[72,73] function[73,78|73,77] dimension[78,81|78,79|79,81]integer comma[81,82] whitespace[82,84] dimension[84,87|84,85|85,87]integer right-parenthesis[87,88] semicolon[88,89] whitespace[89,90] ident[90,96] colon[96,97] function[97,124|97,123] dimension[124,128|124,126|126,128]integer comma[128,129] dimension[129,133|129,131|131,133]integer comma[133,134] function[134,161|134,160] dimension[161,165|161,163|163,165]integer comma[165,166] dimension[166,170|166,168|168,170]integer comma[170,171] dimension[171,175|171,173|173,175]integer right-parenthesis[175,176] right-parenthesis[176,177] semicolon[177,178] whitespace[178,179] ident[179,185] colon[185,186] function[186,191|186,190] dimension[191,196|191,194|194,196]integer comma[196,197] whitespace[197,198] delim[198,199] whitespace[199,200] dimension[200,204|200,202|202,204]integer comma[204,205] whitespace[205,206] dimension[206,211|206,209|209,211]integer comma[211,212] whitespace[212,213] delim[213,214] whitespace[214,215] dimension[215,219|215,217|217,219]integer right-parenthesis[219,220] semicolon[220,221] whitespace[221,222] ident[222,228] colon[228,229] function[229,234|229,233] dimension[234,237|234,235|235,237]integer delim[237,238] whitespace[238,239] dimension[239,242|239,240|240,242]integer comma[242,243] dimension[243,246|243,244|244,246]integer whitespace[246,247] dimension[247,251|247,249|249,251]integer comma[251,252] dimension[252,255|252,253|253,255]integer whitespace[255,256] delim[256,257] whitespace[257,258] dimension[258,261|258,259|259,261]integer right-parenthesis[261,262] semicolon[262,263] whitespace[263,264] ident[264,270] colon[270,271] function[271,276|271,275] string[276,293|277,292] comma[293,294] whitespace[294,295] string[295,298|296,297] string[298,301|299,300] right-parenthesis[301,302] semicolon[302,303] whitespace[303,304] ident[304,310] colon[310,311] function[311,316|311,315] comment[316,327|318,325|316,318]/* whitespace[327,328] comment[328,340|330,338|328,330]/* dimension[340,343|340,341|341,343]integer comma[343,344] dimension[344,347|344,345|345,347]integer comment[347,357|349,355|347,349]/* right-parenthesis[357,358] semicolon[358,359] whitespace[359,360] ident[360,366] colon[366,367] function[367,372|367,371] dimension[372,375|372,373|373,375]integer comma[375,376] comma[376,377] dimension[377,380|377,378|378,380]integer right-parenthesis[380,381] semicolon[381,382] whitespace[382,383] ident[383,389] colon[389,390] function[390,395|390,394] dimension[395,398|395,396|396,398]integer comma[398,399] right-parenthesis[399,400] semicolon[400,401] whitespace[401,402] ident[402,408] colon[408,409] function[409,414|409,413] string[414,417|415,416] function[417,421|417,420] whitespace[421,422] ident[422,427] whitespace[427,428] comma[428,429] whitespace[429,430] string[430,433|431,432] whitespace[433,435] string[435,438|436,437] whitespace[438,439] right-parenthesis[439,440] right-parenthesis[440,441] semicolon[441,442] whitespace[442,443] ident[443,448] colon[448,449] function[449,454|449,453] dimension[454,457|454,455|455,457]integer comma[457,458] dimension[458,461|458,459|459,461]integer comma[461,462] dimension[462,465|462,463|463,465]integer right-parenthesis[465,466] semicolon[466,467] whitespace[467,468] ident[468,474] colon[474,475] function[475,482|475,481] dimension[482,485|482,483|483,485]integer comma[485,486] dimension[486,489|486,487|487,489]integer comma[489,490] dimension[490,493|490,491|491,493]integer right-parenthesis[493,494] semicolon[494,495] whitespace[495,496] ident[496,504] colon[504,505] ident[505,508] whitespace[508,509] ident[509,513] string[513,520|514,519] semicolon[520,521] whitespace[521,522] ident[522,528] colon[528,529] ident[529,535] colon[535,536] ident[536,552] delim[552,553] ident[553,562] delim[562,563] function[563,569|563,568] ident[569,576] delim[576,577] number[577,579]integer right-parenthesis[579,580] semicolon[580,581] whitespace[581,582] ident[582,587] colon[587,588] function[588,593|588,592] number[593,596]integer comma[596,597] percentage[597,600|597,599]integer right-parenthesis[600,601] semicolon[601,602] whitespace[602,603] ident[603,613] colon[613,614] function[614,631|614,630] ident[631,637] comma[637,638] ident[638,642] whitespace[642,643] ident[643,646] comma[646,647] ident[647,652] whitespace[652,653] ident[653,659] comma[659,660] function[660,665|660,664] ident[665,668] right-parenthesis[668,669] comma[669,670] function[670,673|670,672] ident[673,677] right-parenthesis[677,678] right-parenthesis[678,679] semicolon[679,680] whitespace[680,681] right-curly-bracket[681,682] whitespace[682,683] end=683
```

## parses: tree

```
Stylesheet[0,683]
  rules: QualifiedRule[0,682] block[2,682]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,64] name="custom" name[4,10] value[11,64]
      value: Function[11,64] name="func" name[11,15]
        value[0]: Dimension[16,19] name="px" value=1 integer name[17,19] value[16,17]
        value[1]: Comma[19,20] value=","
        value[2]: Dimension[20,23] name="px" value=1 integer name[21,23] value[20,21]
        value[3]: Comma[23,24] value=","
        value[4]: Dimension[24,27] name="px" value=1 integer name[25,27] value[24,25]
        value[5]: Comma[27,28] value=","
        value[6]: Function[28,63] name="func" name[28,32]
          value[0]: Dimension[33,36] name="px" value=1 integer name[34,36] value[33,34]
          value[1]: Comma[36,37] value=","
          value[2]: Dimension[37,40] name="px" value=1 integer name[38,40] value[37,38]
          value[3]: Comma[40,41] value=","
          value[4]: Dimension[41,44] name="px" value=1 integer name[42,44] value[41,42]
          value[5]: Comma[44,45] value=","
          value[6]: Function[45,62] name="func" name[45,49]
            value[0]: Dimension[50,53] name="px" value=1 integer name[51,53] value[50,51]
            value[1]: Comma[53,54] value=","
            value[2]: Dimension[54,57] name="px" value=1 integer name[55,57] value[54,55]
            value[3]: Comma[57,58] value=","
            value[4]: Dimension[58,61] name="px" value=1 integer name[59,61] value[58,59]
    declarations[1]: Declaration[66,88] name="custom" name[66,72] value[73,88]
      value: Function[73,88] name="func" name[73,77]
        value[0]: Dimension[78,81] name="px" value=1 integer name[79,81] value[78,79]
        value[1]: Comma[81,82] value=","
        value[2]: Whitespace[82,84] value="\n\n"
        value[3]: Dimension[84,87] name="px" value=2 integer name[85,87] value[84,85]
    declarations[2]: Declaration[90,177] name="custom" name[90,96] value[97,177]
      value: Function[97,177] name="very-long-unknown-function" name[97,123]
        value[0]: Dimension[124,128] name="px" value=10 integer name[126,128] value[124,126]
        value[1]: Comma[128,129] value=","
        value[2]: Dimension[129,133] name="px" value=20 integer name[131,133] value[129,131]
        value[3]: Comma[133,134] value=","
        value[4]: Function[134,176] name="very-long-unknown-function" name[134,160]
          value[0]: Dimension[161,165] name="px" value=30 integer name[163,165] value[161,163]
          value[1]: Comma[165,166] value=","
          value[2]: Dimension[166,170] name="px" value=40 integer name[168,170] value[166,168]
          value[3]: Comma[170,171] value=","
          value[4]: Dimension[171,175] name="px" value=50 integer name[173,175] value[171,173]
    declarations[3]: Declaration[179,220] name="custom" name[179,185] value[186,220]
      value: Function[186,220] name="func" name[186,190]
        value[0]: Dimension[191,196] name="px" value=20 integer name[194,196] value[191,194]
        value[1]: Comma[196,197] value=","
        value[2]: Whitespace[197,198] value=" "
        value[3]: Delim[198,199] value="+"
        value[4]: Whitespace[199,200] value=" "
        value[5]: Dimension[200,204] name="px" value=20 integer name[202,204] value[200,202]
        value[6]: Comma[204,205] value=","
        value[7]: Whitespace[205,206] value=" "
        value[8]: Dimension[206,211] name="px" value=-20 integer name[209,211] value[206,209]
        value[9]: Comma[211,212] value=","
        value[10]: Whitespace[212,213] value=" "
        value[11]: Delim[213,214] value="-"
        value[12]: Whitespace[214,215] value=" "
        value[13]: Dimension[215,219] name="px" value=20 integer name[217,219] value[215,217]
    declarations[4]: Declaration[222,262] name="custom" name[222,228] value[229,262]
      value: Function[229,262] name="func" name[229,233]
        value[0]: Dimension[234,237] name="px" value=1 integer name[235,237] value[234,235]
        value[1]: Delim[237,238] value="+"
        value[2]: Whitespace[238,239] value=" "
        value[3]: Dimension[239,242] name="px" value=2 integer name[240,242] value[239,240]
        value[4]: Comma[242,243] value=","
        value[5]: Dimension[243,246] name="px" value=1 integer name[244,246] value[243,244]
        value[6]: Whitespace[246,247] value=" "
        value[7]: Dimension[247,251] name="px" value=2 integer name[249,251] value[247,249]
        value[8]: Comma[251,252] value=","
        value[9]: Dimension[252,255] name="px" value=1 integer name[253,255] value[252,253]
        value[10]: Whitespace[255,256] value=" "
        value[11]: Delim[256,257] value="+"
        value[12]: Whitespace[257,258] value=" "
        value[13]: Dimension[258,261] name="px" value=2 integer name[259,261] value[258,259]
    declarations[5]: Declaration[264,302] name="custom" name[264,270] value[271,302]
      value: Function[271,302] name="func" name[271,275]
        value[0]: String[276,293] value="a,b:c/* text */" value[277,292]
        value[1]: Comma[293,294] value=","
        value[2]: Whitespace[294,295] value=" "
        value[3]: String[295,298] value="x" value[296,297]
        value[4]: String[298,301] value="y" value[299,300]
    declarations[6]: Declaration[304,358] name="custom" name[304,310] value[311,358]
      value: Function[311,358] name="func" name[311,315]
        value[0]: Whitespace[327,328] value="\n"
        value[1]: Dimension[340,343] name="px" value=1 integer name[341,343] value[340,341]
        value[2]: Comma[343,344] value=","
        value[3]: Dimension[344,347] name="px" value=2 integer name[345,347] value[344,345]
    declarations[7]: Declaration[360,381] name="custom" name[360,366] value[367,381]
      value: Function[367,381] name="func" name[367,371]
        value[0]: Dimension[372,375] name="px" value=1 integer name[373,375] value[372,373]
        value[1]: Comma[375,376] value=","
        value[2]: Comma[376,377] value=","
        value[3]: Dimension[377,380] name="px" value=2 integer name[378,380] value[377,378]
    declarations[8]: Declaration[383,400] name="custom" name[383,389] value[390,400]
      value: Function[390,400] name="func" name[390,394]
        value[0]: Dimension[395,398] name="px" value=1 integer name[396,398] value[395,396]
        value[1]: Comma[398,399] value=","
    declarations[9]: Declaration[402,441] name="custom" name[402,408] value[409,441]
      value: Function[409,441] name="func" name[409,413]
        value[0]: String[414,417] value="a" value[415,416]
        value[1]: Function[417,440] name="var" name[417,420]
          value[0]: Whitespace[421,422] value=" "
          value[1]: Ident[422,427] value="--raw"
          value[2]: Whitespace[427,428] value=" "
          value[3]: Comma[428,429] value=","
          value[4]: Whitespace[429,430] value=" "
          value[5]: String[430,433] value="B" value[431,432]
          value[6]: Whitespace[433,435] value="  "
          value[7]: String[435,438] value="C" value[436,437]
          value[8]: Whitespace[438,439] value=" "
    declarations[10]: Declaration[443,466] name="--raw" name[443,448] value[449,466]
      value: Function[449,466] name="func" name[449,453]
        value[0]: Dimension[454,457] name="px" value=1 integer name[455,457] value[454,455]
        value[1]: Comma[457,458] value=","
        value[2]: Dimension[458,461] name="px" value=1 integer name[459,461] value[458,459]
        value[3]: Comma[461,462] value=","
        value[4]: Dimension[462,465] name="px" value=1 integer name[463,465] value[462,463]
    declarations[11]: Declaration[468,494] name="custom" name[468,474] value[475,494]
      value: Function[475,494] name="--call" name[475,481]
        value[0]: Dimension[482,485] name="px" value=1 integer name[483,485] value[482,483]
        value[1]: Comma[485,486] value=","
        value[2]: Dimension[486,489] name="px" value=1 integer name[487,489] value[486,487]
        value[3]: Comma[489,490] value=","
        value[4]: Dimension[490,493] name="px" value=1 integer name[491,493] value[490,491]
    declarations[12]: Declaration[496,520] name="composes" name[496,504] value[505,520]
      value[0]: Ident[505,508] value="foo"
      value[1]: Whitespace[508,509] value=" "
      value[2]: Ident[509,513] value="from"
      value[3]: String[513,520] value="x.css" value[514,519]
    declarations[13]: Declaration[522,580] name="filter" name[522,528] value[529,580]
      value[0]: Ident[529,535] value="progid"
      value[1]: Colon[535,536] value=":"
      value[2]: Ident[536,552] value="DXImageTransform"
      value[3]: Delim[552,553] value="."
      value[4]: Ident[553,562] value="Microsoft"
      value[5]: Delim[562,563] value="."
      value[6]: Function[563,580] name="Alpha" name[563,568]
        value[0]: Ident[569,576] value="Opacity"
        value[1]: Delim[576,577] value="="
        value[2]: Number[577,579] value=50 integer value[577,579]
    declarations[14]: Declaration[582,601] name="color" name[582,587] value[588,601]
      value: Function[588,601] name="gray" name[588,592]
        value[0]: Number[593,596] value=255 integer value[593,596]
        value[1]: Comma[596,597] value=","
        value[2]: Percentage[597,600] value=50 integer value[597,599]
    declarations[15]: Declaration[603,679] name="background" name[603,613] value[614,679]
      value: Function[614,679] name="-webkit-gradient" name[614,630]
        value[0]: Ident[631,637] value="linear"
        value[1]: Comma[637,638] value=","
        value[2]: Ident[638,642] value="left"
        value[3]: Whitespace[642,643] value=" "
        value[4]: Ident[643,646] value="top"
        value[5]: Comma[646,647] value=","
        value[6]: Ident[647,652] value="right"
        value[7]: Whitespace[652,653] value=" "
        value[8]: Ident[653,659] value="bottom"
        value[9]: Comma[659,660] value=","
        value[10]: Function[660,669] name="from" name[660,664]
          value: Ident[665,668] value="red"
        value[11]: Comma[669,670] value=","
        value[12]: Function[670,678] name="to" name[670,672]
          value: Ident[673,677] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  custom: func(1px, 1px, 1px, func(1px, 1px, 1px, func(1px, 1px, 1px)));
  custom: func(
    1px,

    2px
  );
  custom: very-long-unknown-function(
    10px,
    20px,
    very-long-unknown-function(30px, 40px, 50px)
  );
  custom: func(+20px, +20px, -20px, - 20px);
  custom: func(1px+ 2px, 1px +2px, 1px + 2px);
  custom: func("a,b:c/* text */", "x" "y");
  custom: func(/* first */ /* second */ 1px, 2px /* last */);
  custom: func(1px, , 2px);
  custom: func(1px,);
  custom: func("a" var(--raw, "B" "C"));
  --raw: func(1px, 1px, 1px);
  custom: --call(1px, 1px, 1px);
  composes: foo from"x.css";
  filter: progid:DXImageTransform.Microsoft.Alpha(Opacity=50);
  color: gray(255, 50%);
  background: -webkit-gradient(
    linear,
    left top,
    right bottom,
    from(red),
    to(blue)
  );
}

```

## prints {"mode":"minify"}: code

```
a{custom:func(1px,1px,1px,func(1px,1px,1px,func(1px,1px,1px)));custom:very-long-unknown-function(10px,20px,very-long-unknown-function(30px,40px,50px));custom:func(20px,+ 20px,-20px,- 20px);custom:func(1px+ 2px,1px 2px,1px + 2px);custom:func("a,b:c/* text */","x""y");custom:func(1px,2px);custom:func(1px,,2px);custom:func(1px,);custom:func("a"var(--raw,"B" "C"));--raw:func(1px,1px,1px);custom:--call(1px,1px,1px);composes:foo from"x.css";filter:progid:DXImageTransform.Microsoft.Alpha(Opacity=50);color:gray(255,50%);background:-webkit-gradient(linear,left top,right bottom,from(red),to(blue))}
```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
a {
  custom: func(
    1px,
    1px,
    1px,
    func(
      1px,
      1px,
      1px,
      func(1px, 1px, 1px)
    )
  );
  custom: func(
    1px,

    2px
  );
  custom: very-long-unknown-function(
    10px,
    20px,
    very-long-unknown-function(
      30px,
      40px,
      50px
    )
  );
  custom: func(
    +20px, +20px, -20px, - 20px
  );
  custom: func(
    1px+ 2px,
    1px +2px,
    1px + 2px
  );
  custom: func(
    "a,b:c/* text */",
    "x" "y"
  );
  custom: func(
    /* first */ /* second */ 1px,
    2px /* last */
  );
  custom: func(1px, , 2px);
  custom: func(1px,);
  custom: func("a" var(--raw, "B" "C"));
  --raw: func(1px, 1px, 1px);
  custom: --call(1px, 1px, 1px);
  composes: foo from"x.css";
  filter: progid:DXImageTransform.Microsoft.Alpha(Opacity=50);
  color: gray(255, 50%);
  background: -webkit-gradient(
    linear,
    left top,
    right bottom,
    from(red),
    to(blue)
  );
}

```

## prints {"mode":"beautify","printWidth":120,"source":"input.css"}: code

```
a {
  custom: func(1px, 1px, 1px, func(1px, 1px, 1px, func(1px, 1px, 1px)));
  custom: func(
    1px,

    2px
  );
  custom: very-long-unknown-function(10px, 20px, very-long-unknown-function(30px, 40px, 50px));
  custom: func(+20px, +20px, -20px, - 20px);
  custom: func(1px+ 2px, 1px +2px, 1px + 2px);
  custom: func("a,b:c/* text */", "x" "y");
  custom: func(/* first */ /* second */ 1px, 2px /* last */);
  custom: func(1px, , 2px);
  custom: func(1px,);
  custom: func("a" var(--raw, "B" "C"));
  --raw: func(1px, 1px, 1px);
  custom: --call(1px, 1px, 1px);
  composes: foo from"x.css";
  filter: progid:DXImageTransform.Microsoft.Alpha(Opacity=50);
  color: gray(255, 50%);
  background: -webkit-gradient(linear, left top, right bottom, from(red), to(blue));
}

```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
a {
    custom: func(
        1px,
        1px,
        1px,
        func(
            1px,
            1px,
            1px,
            func(1px, 1px, 1px)
        )
    );
    custom: func(
        1px,

        2px
    );
    custom: very-long-unknown-function(
        10px,
        20px,
        very-long-unknown-function(
            30px,
            40px,
            50px
        )
    );
    custom: func(
        +20px, +20px, -20px, - 20px
    );
    custom: func(
        1px+ 2px,
        1px +2px,
        1px + 2px
    );
    custom: func(
        "a,b:c/* text */",
        "x" "y"
    );
    custom: func(
        /* first */ /* second */ 1px,
        2px /* last */
    );
    custom: func(1px, , 2px);
    custom: func(1px,);
    custom: func(
        "a" var(--raw, "B" "C")
    );
    --raw: func(1px, 1px, 1px);
    custom: --call(1px, 1px, 1px);
    composes: foo from"x.css";
    filter: progid:DXImageTransform.Microsoft.Alpha(Opacity=50);
    color: gray(255, 50%);
    background: -webkit-gradient(
        linear,
        left top,
        right bottom,
        from(red),
        to(blue)
    );
}

```

## prints {"mode":"beautify","transforms":{"comments":false},"source":"input.css"}: code

```
a {
  custom: func(1px, 1px, 1px, func(1px, 1px, 1px, func(1px, 1px, 1px)));
  custom: func(
    1px,

    2px
  );
  custom: very-long-unknown-function(
    10px,
    20px,
    very-long-unknown-function(30px, 40px, 50px)
  );
  custom: func(+20px, +20px, -20px, - 20px);
  custom: func(1px+ 2px, 1px +2px, 1px + 2px);
  custom: func("a,b:c/* text */", "x" "y");
  custom: func(1px, 2px);
  custom: func(1px, , 2px);
  custom: func(1px,);
  custom: func("a" var(--raw, "B" "C"));
  --raw: func(1px, 1px, 1px);
  custom: --call(1px, 1px, 1px);
  composes: foo from"x.css";
  filter: progid:DXImageTransform.Microsoft.Alpha(Opacity=50);
  color: gray(255, 50%);
  background: -webkit-gradient(
    linear,
    left top,
    right bottom,
    from(red),
    to(blue)
  );
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
a{custom:func(1px,1px,1px,func(1px,1px,1px,func(1px,1px,1px)));custom:very-long-unknown-function(10px,20px,very-long-unknown-function(30px,40px,50px));custom:func(20px,+ 20px,-20px,- 20px);custom:func(1px+ 2px,1px 2px,1px + 2px);custom:func("a,b:c/* text */","x""y");custom:func(1px,2px);custom:func(1px,,2px);custom:func(1px,);custom:func("a"var(--raw,"B" "C"));--raw:func(1px,1px,1px);custom:--call(1px,1px,1px);composes:foo from"x.css";filter:progid:DXImageTransform.Microsoft.Alpha(Opacity=50);color:gray(255,50%);background:-webkit-gradient(linear,left top,right bottom,from(red),to(blue))}
```

## prints {"mode":"copy"}: code

```
a {
custom:func(1px,1px,1px,func(1px,1px,1px,func(1px,1px,1px)));
custom:func(1px,

2px);
custom:very-long-unknown-function(10px,20px,very-long-unknown-function(30px,40px,50px));
custom:func(+20px, + 20px, -20px, - 20px);
custom:func(1px+ 2px,1px +2px,1px + 2px);
custom:func("a,b:c/* text */", "x""y");
custom:func(/* first */
/* second */1px,2px/* last */);
custom:func(1px,,2px);
custom:func(1px,);
custom:func("a"var( --raw , "B"  "C" ));
--raw:func(1px,1px,1px);
custom:--call(1px,1px,1px);
composes:foo from"x.css";
filter:progid:DXImageTransform.Microsoft.Alpha(Opacity=50);
color:gray(255,50%);
background:-webkit-gradient(linear,left top,right bottom,from(red),to(blue));
}

```
