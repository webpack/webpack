## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,12] colon[12,13] whitespace[13,14] function[14,19|14,18] whitespace[19,21] ident[21,24] whitespace[24,25] comma[25,26] whitespace[26,27] ident[27,30] whitespace[30,32] right-parenthesis[32,33] semicolon[33,34] whitespace[34,37] ident[37,42] colon[42,43] whitespace[43,44] function[44,48|44,47] whitespace[48,49] ident[49,56] whitespace[56,57] comma[57,58] whitespace[58,59] function[59,63|59,62] number[63,64]integer comma[64,65] number[65,66]integer comma[66,67] number[67,68]integer right-parenthesis[68,69] whitespace[69,70] right-parenthesis[70,71] semicolon[71,72] whitespace[72,75] ident[75,80] colon[80,81] whitespace[81,82] function[82,86|82,85] ident[86,93] comma[93,94] whitespace[94,95] right-parenthesis[95,96] semicolon[96,97] whitespace[97,100] ident[100,106] colon[106,107] whitespace[107,108] function[108,112|108,111] whitespace[112,113] ident[113,133] whitespace[133,134] comma[134,135] whitespace[135,136] dimension[136,140|136,138|138,140]integer whitespace[140,141] right-parenthesis[141,142] semicolon[142,143] whitespace[143,146] ident[146,156] colon[156,157] whitespace[157,158] function[158,162|158,161] whitespace[162,165] ident[165,172] comma[172,173] whitespace[173,174] ident[174,182] whitespace[182,186] comma[186,187] whitespace[187,188] right-parenthesis[188,189] semicolon[189,190] whitespace[190,193] ident[193,203] colon[203,204] whitespace[204,205] function[205,214|205,213] whitespace[214,215] string[215,222|216,221] whitespace[222,223] comma[223,224] whitespace[224,225] function[225,229|225,228] whitespace[229,230] ident[230,238] whitespace[238,239] comma[239,240] whitespace[240,241] string[241,244|242,243] whitespace[244,245] string[245,248|246,247] whitespace[248,249] right-parenthesis[249,250] whitespace[250,251] right-parenthesis[251,252] semicolon[252,253] whitespace[253,256] ident[256,266] colon[266,267] whitespace[267,268] warning[277,278]:unexpected-character-in-url bad-url[268,294] right-parenthesis[294,295] semicolon[295,296] whitespace[296,299] ident[299,309] colon[309,310] whitespace[310,311] function[311,315|311,314] string[315,326|316,325] right-parenthesis[326,327] semicolon[327,328] whitespace[328,331] ident[331,341] colon[341,342] whitespace[342,343] url[343,374|347,373] semicolon[374,375] whitespace[375,378] ident[378,385] colon[385,386] whitespace[386,387] string[387,394|388,393] whitespace[394,395] string[395,407|396,406] semicolon[407,408] whitespace[408,409] right-curly-bracket[409,410] whitespace[410,411] at-keyword[411,418|412,418] whitespace[418,419] ident[419,421] whitespace[421,424] function[424,426|424,425] delim[426,427] delim[427,428] ident[428,433] delim[433,434] ident[434,444] delim[444,445] ident[445,448] delim[448,449] ident[449,452] delim[452,453] ident[453,459] delim[459,460] ident[460,464] delim[464,465] ident[465,469] colon[469,470] number[470,473]integer comma[473,474] dimension[474,483|474,477|477,483]integer right-parenthesis[483,484] semicolon[484,485] whitespace[485,486] ident[486,487] whitespace[487,488] left-curly-bracket[488,489] whitespace[489,490] ident[490,495] colon[495,496] function[496,500|496,499] ident[500,503] comma[503,504] comma[504,505] right-parenthesis[505,506] semicolon[506,507] whitespace[507,508] ident[508,513] colon[513,514] function[514,518|514,517] ident[518,521] comma[521,522] whitespace[522,523] comment[523,533|525,531|523,525]/* right-parenthesis[533,534] semicolon[534,535] whitespace[535,536] ident[536,546] colon[546,547] warning[559,560]:unexpected-character-in-url bad-url[547,564] semicolon[564,565] whitespace[565,566] ident[566,576] colon[576,577] warning[589,590]:unexpected-character-in-url bad-url[577,594] right-parenthesis[594,595] ident[595,600] semicolon[600,601] whitespace[601,602] ident[602,612] colon[612,613] url[613,642|617,641] semicolon[642,643] whitespace[643,644] right-curly-bracket[644,645] whitespace[645,646] ident[646,647] whitespace[647,648] left-curly-bracket[648,649] whitespace[649,650] ident[650,655] colon[655,656] whitespace[656,657] function[657,661|657,660] whitespace[661,662] ident[662,665] end=665
```

## parses: tree

```
Stylesheet[0,665]
  rules[0]: QualifiedRule[0,410] block[2,410]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[6,33] name="custom" name[6,12] value[14,33]
      value: Function[14,33] name="func" name[14,18]
        value[0]: Whitespace[19,21] value="  "
        value[1]: Ident[21,24] value="one"
        value[2]: Whitespace[24,25] value=" "
        value[3]: Comma[25,26] value=","
        value[4]: Whitespace[26,27] value=" "
        value[5]: Ident[27,30] value="two"
        value[6]: Whitespace[30,32] value="  "
    declarations[1]: Declaration[37,71] name="color" name[37,42] value[44,71]
      value: Function[44,71] name="var" name[44,47]
        value[0]: Whitespace[48,49] value=" "
        value[1]: Ident[49,56] value="--color"
        value[2]: Whitespace[56,57] value=" "
        value[3]: Comma[57,58] value=","
        value[4]: Whitespace[58,59] value=" "
        value[5]: Function[59,69] name="rgb" name[59,62]
          value[0]: Number[63,64] value=1 integer value[63,64]
          value[1]: Comma[64,65] value=","
          value[2]: Number[65,66] value=2 integer value[65,66]
          value[3]: Comma[66,67] value=","
          value[4]: Number[67,68] value=3 integer value[67,68]
        value[6]: Whitespace[69,70] value=" "
    declarations[2]: Declaration[75,96] name="color" name[75,80] value[82,96]
      value: Function[82,96] name="var" name[82,85]
        value[0]: Ident[86,93] value="--color"
        value[1]: Comma[93,94] value=","
        value[2]: Whitespace[94,95] value=" "
    declarations[3]: Declaration[100,142] name="margin" name[100,106] value[108,142]
      value: Function[108,142] name="env" name[108,111]
        value[0]: Whitespace[112,113] value=" "
        value[1]: Ident[113,133] value="safe-area-inset-left"
        value[2]: Whitespace[133,134] value=" "
        value[3]: Comma[134,135] value=","
        value[4]: Whitespace[135,136] value=" "
        value[5]: Dimension[136,140] name="px" value=10 integer name[138,140] value[136,138]
        value[6]: Whitespace[140,141] value=" "
    declarations[4]: Declaration[146,189] name="--fallback" name[146,156] value[158,189]
      value: Function[158,189] name="var" name[158,161]
        value[0]: Whitespace[162,165] value="   "
        value[1]: Ident[165,172] value="--first"
        value[2]: Comma[172,173] value=","
        value[3]: Whitespace[173,174] value=" "
        value[4]: Ident[174,182] value="--second"
        value[5]: Whitespace[182,186] value="    "
        value[6]: Comma[186,187] value=","
        value[7]: Whitespace[187,188] value=" "
    declarations[5]: Declaration[193,252] name="--function" name[193,203] value[205,252]
      value: Function[205,252] name="--custom" name[205,213]
        value[0]: Whitespace[214,215] value=" "
        value[1]: String[215,222] value="a,b:c" value[216,221]
        value[2]: Whitespace[222,223] value=" "
        value[3]: Comma[223,224] value=","
        value[4]: Whitespace[224,225] value=" "
        value[5]: Function[225,250] name="var" name[225,228]
          value[0]: Whitespace[229,230] value=" "
          value[1]: Ident[230,238] value="--nested"
          value[2]: Whitespace[238,239] value=" "
          value[3]: Comma[239,240] value=","
          value[4]: Whitespace[240,241] value=" "
          value[5]: String[241,244] value="a" value[242,243]
          value[6]: Whitespace[244,245] value=" "
          value[7]: String[245,248] value="b" value[246,247]
          value[8]: Whitespace[248,249] value=" "
        value[6]: Whitespace[250,251] value=" "
    declarations[6]: Declaration[256,295] name="background" name[256,266] value[268,295]
      value[0]: BadUrl[268,294] value="url(--var(foo-bar,#dadce0)"
      value[1]: RightParenthesis[294,295] value=")"
    declarations[7]: Declaration[299,327] name="background" name[299,309] value[311,327]
      value: Function[311,327] name="url" name[311,314]
        value: String[315,326] value="a,b:c.png" value[316,325]
    declarations[8]: Declaration[331,374] name="background" name[331,341] value[343,374]
      value: Url[343,374] value="data:image/png;base64,AAAA" value[347,373]
    declarations[9]: Declaration[378,407] name="content" name[378,385] value[387,407]
      value[0]: String[387,394] value="x,y:z" value[388,393]
      value[1]: Whitespace[394,395] value=" "
      value[2]: String[395,407] value="var( a,b )" value[396,406]
  rules[1]: AtRule[411,484] name="import" name[412,418]
    prelude[0]: Whitespace[418,419] value=" "
    prelude[1]: Ident[419,421] value="ur"
    prelude[2]: Whitespace[421,424] value="\n  "
    prelude[3]: Function[424,484] name="l" name[424,425]
      value[0]: Delim[426,427] value="/"
      value[1]: Delim[427,428] value="/"
      value[2]: Ident[428,433] value="fonts"
      value[3]: Delim[433,434] value="."
      value[4]: Ident[434,444] value="googleapis"
      value[5]: Delim[444,445] value="."
      value[6]: Ident[445,448] value="com"
      value[7]: Delim[448,449] value="/"
      value[8]: Ident[449,452] value="css"
      value[9]: Delim[452,453] value="?"
      value[10]: Ident[453,459] value="family"
      value[11]: Delim[459,460] value="="
      value[12]: Ident[460,464] value="Open"
      value[13]: Delim[464,465] value="+"
      value[14]: Ident[465,469] value="Sans"
      value[15]: Colon[469,470] value=":"
      value[16]: Number[470,473] value=400 integer value[470,473]
      value[17]: Comma[473,474] value=","
      value[18]: Dimension[474,483] name="italic" value=400 integer name[477,483] value[474,477]
  rules[2]: QualifiedRule[486,645] block[488,645]
    prelude[0]: Ident[486,487] value="a"
    prelude[1]: Whitespace[487,488] value=" "
    declarations[0]: Declaration[490,506] name="color" name[490,495] value[496,506]
      value: Function[496,506] name="var" name[496,499]
        value[0]: Ident[500,503] value="--x"
        value[1]: Comma[503,504] value=","
        value[2]: Comma[504,505] value=","
    declarations[1]: Declaration[508,534] name="color" name[508,513] value[514,534]
      value: Function[514,534] name="var" name[514,517]
        value[0]: Ident[518,521] value="--x"
        value[1]: Comma[521,522] value=","
        value[2]: Whitespace[522,523] value=" "
    declarations[2]: Declaration[536,564] name="background" name[536,546] value[547,564]
      value: BadUrl[547,564] value="url(--custom(a,b)"
    declarations[3]: Declaration[566,600] name="background" name[566,576] value[577,600]
      value[0]: BadUrl[577,594] value="url(--custom(a,b)"
      value[1]: RightParenthesis[594,595] value=")"
      value[2]: Ident[595,600] value="extra"
    declarations[4]: Declaration[602,642] name="background" name[602,612] value[613,642]
      value: Url[613,642] value="https://example.test/a,b" value[617,641]
  rules[3]: QualifiedRule[646,665] block[648,665]
    prelude[0]: Ident[646,647] value="a"
    prelude[1]: Whitespace[647,648] value=" "
    declarations: Declaration[650,665] name="--eof" name[650,655] value[657,665]
      value: Function[657,665] name="var" name[657,660]
        value[0]: Whitespace[661,662] value=" "
        value[1]: Ident[662,665] value="--x"
```

## parses: errors

```
warning[277,278]:unexpected-character-in-url warning[559,560]:unexpected-character-in-url warning[589,590]:unexpected-character-in-url
```

## prints {"mode":"beautify"}: code

```
a {
  custom: func(one, two);
  color: var(--color, rgb(1, 2, 3));
  color: var(--color,);
  margin: env(safe-area-inset-left, 10px);
  --fallback: var(--first, --second,);
  --function: --custom("a,b:c", var(--nested, "a" "b"));
  background: url(--var(foo-bar, #dadce0));
  background: url("a,b:c.png");
  background: url(data:image/png;base64,AAAA);
  content: "x,y:z" "var( a,b )";
}
@import ur
  l(//fonts.googleapis.com/css?family=Open+Sans:400,400italic);
a {
  color: var(--x, ,);
  color: var(--x, /* only */);
  background: url(--custom(a,b);
  background: url(--custom(a, b))extra;
  background: url(https://example.test/a,b);
}
a {
  --eof: var(--x);
}

```

## prints {"mode":"minify"}: code

```
a{custom:func(one,two);color:var(--color,#010203);color:var(--color,);margin:env(safe-area-inset-left,10px);--fallback:var(--first,--second,);--function:--custom("a,b:c",var(--nested,"a" "b"));background:url(--var(foo-bar,#dadce0));background:url(a,b:c.png);background:url(data:image/png;base64,AAAA);content:"x,y:z""var( a,b )"}@import ur l(//fonts.googleapis.com/css?family=Open+Sans:400,400italic);a{color:var(--x,,);color:var(--x,);--eof:var(--x);background:url(--custom(a,b);background:url(--custom(a,b))extra;background:url(https://example.test/a,b)}
```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
a {
    custom: func(one, two);
    color: var(--color, rgb(1, 2, 3));
    color: var(--color,);
    margin: env(
        safe-area-inset-left,
        10px
    );
    --fallback: var(--first, --second,);
    --function: --custom(
        "a,b:c",
        var(--nested, "a" "b")
    );
    background: url(--var(foo-bar, #dadce0));
    background: url("a,b:c.png");
    background: url(data:image/png;base64,AAAA);
    content: "x,y:z" "var( a,b )";
}
@import ur
    l(//fonts.googleapis.com/css?family=Open+Sans:400,400italic);
a {
    color: var(--x, ,);
    color: var(--x, /* only */);
    background: url(--custom(a,b);
    background: url(--custom(a, b))extra;
    background: url(https://example.test/a,b);
}
a {
    --eof: var(--x);
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
a{custom:func(one,two);color:var(--color,#010203);color:var(--color,);margin:env(safe-area-inset-left,10px);--fallback:var(--first,--second,);--function:--custom("a,b:c",var(--nested,"a" "b"));background:url(--var(foo-bar,#dadce0));background:url(a,b:c.png);background:url(data:image/png;base64,AAAA);content:"x,y:z""var( a,b )"}@import ur l(//fonts.googleapis.com/css?family=Open+Sans:400,400italic);a{color:var(--x,,);color:var(--x,);--eof:var(--x);background:url(--custom(a,b);background:url(--custom(a,b))extra;background:url(https://example.test/a,b)}
```

## prints {"mode":"copy"}: code

```
a {
  custom: func(  one , two  );
  color: var( --color , rgb(1,2,3) );
  color: var(--color, );
  margin: env( safe-area-inset-left , 10px );
  --fallback: var(   --first, --second    , );
  --function: --custom( "a,b:c" , var( --nested , "a" "b" ) );
  background: url(--var(foo-bar,#dadce0));
  background: url("a,b:c.png");
  background: url(data:image/png;base64,AAAA);
  content: "x,y:z" "var( a,b )";
}
@import ur
  l(//fonts.googleapis.com/css?family=Open+Sans:400,400italic);
a { color:var(--x,,); color:var(--x, /* only */); background:url(--custom(a,b); background:url(--custom(a,b))extra; background:url(https://example.test/a,b); }
a { --eof: var( --x
```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
a {
  custom: func(one, two);
  color: var(--color, rgb(1, 2, 3));
  color: var(--color,);
  margin: env(
    safe-area-inset-left,
    10px
  );
  --fallback: var(--first, --second,);
  --function: --custom(
    "a,b:c",
    var(--nested, "a" "b")
  );
  background: url(--var(foo-bar, #dadce0));
  background: url("a,b:c.png");
  background: url(data:image/png;base64,AAAA);
  content: "x,y:z" "var( a,b )";
}
@import ur
  l(//fonts.googleapis.com/css?family=Open+Sans:400,400italic);
a {
  color: var(--x, ,);
  color: var(--x, /* only */);
  background: url(--custom(a,b);
  background: url(--custom(a, b))extra;
  background: url(https://example.test/a,b);
}
a {
  --eof: var(--x);
}

```

## prints {"mode":"beautify","transforms":{"comments":false},"source":"input.css"}: code

```
a {
  custom: func(one, two);
  color: var(--color, rgb(1, 2, 3));
  color: var(--color,);
  margin: env(safe-area-inset-left, 10px);
  --fallback: var(--first, --second,);
  --function: --custom("a,b:c", var(--nested, "a" "b"));
  background: url(--var(foo-bar, #dadce0));
  background: url("a,b:c.png");
  background: url(data:image/png;base64,AAAA);
  content: "x,y:z" "var( a,b )";
}
@import ur
  l(//fonts.googleapis.com/css?family=Open+Sans:400,400italic);
a {
  color: var(--x, ,);
  color: var(--x,);
  background: url(--custom(a,b);
  background: url(--custom(a, b))extra;
  background: url(https://example.test/a,b);
}
a {
  --eof: var(--x);
}

```
