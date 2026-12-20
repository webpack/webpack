## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] function[14,24|14,23] comment[24,33|26,31|24,26]/* whitespace[33,34] comment[34,43|36,41|34,36]/* whitespace[43,44] comment[44,55|46,53|44,46]/* dimension[55,59|55,57|57,59]integer comment[59,73|61,71|59,61]/* whitespace[73,74] comment[74,88|76,86|74,76]/* right-parenthesis[88,89] semicolon[89,90] whitespace[90,91] right-curly-bracket[91,92] whitespace[92,93] ident[93,94] whitespace[94,95] left-curly-bracket[95,96] whitespace[96,97] ident[97,106] colon[106,107] function[107,117|107,116] comment[117,154|119,152|117,119]/* whitespace[154,155] comment[155,193|157,191|155,157]/* whitespace[193,194] dimension[194,198|194,196|196,198]integer right-parenthesis[198,199] semicolon[199,200] whitespace[200,201] right-curly-bracket[201,202] whitespace[202,203] ident[203,204] whitespace[204,205] left-curly-bracket[205,206] whitespace[206,207] ident[207,217] colon[217,218] function[218,234|218,233] comment[234,245|236,243|234,236]/* whitespace[245,246] comment[246,258|248,256|246,248]/* ident[258,261] comma[261,262] comment[262,272|264,270|262,264]/* whitespace[272,273] comment[273,287|275,285|273,275]/* ident[287,291] right-parenthesis[291,292] semicolon[292,293] whitespace[293,294] right-curly-bracket[294,295] whitespace[295,296] at-keyword[296,305|297,305] whitespace[305,306] left-parenthesis[306,307] comment[307,327|309,325|307,309]/* ident[327,334] colon[334,335] comment[335,354|337,352|335,337]/* ident[354,358] comment[358,375|360,373|358,360]/* right-parenthesis[375,376] whitespace[376,377] left-curly-bracket[377,378] right-curly-bracket[378,379] whitespace[379,380] at-keyword[380,386|381,386] whitespace[386,387] ident[387,393] whitespace[393,394] ident[394,397] whitespace[397,398] left-parenthesis[398,399] comment[399,417|401,415|399,401]/* ident[417,426] colon[426,427] comment[427,439|429,437|427,429]/* dimension[439,444|439,442|442,444]integer comment[444,461|446,459|444,446]/* right-parenthesis[461,462] whitespace[462,463] left-curly-bracket[463,464] right-curly-bracket[464,465] whitespace[465,466] at-keyword[466,472|467,472] whitespace[472,473] comment[473,485|475,483|473,475]/* whitespace[485,486] ident[486,492] whitespace[492,493] ident[493,496] whitespace[496,497] left-parenthesis[497,498] ident[498,507] colon[507,508] whitespace[508,509] dimension[509,514|509,512|512,514]integer right-parenthesis[514,515] comma[515,516] whitespace[516,517] ident[517,522] whitespace[522,523] ident[523,526] whitespace[526,527] left-parenthesis[527,528] ident[528,538] right-parenthesis[538,539] whitespace[539,540] left-curly-bracket[540,541] right-curly-bracket[541,542] whitespace[542,543] ident[543,544] whitespace[544,545] left-curly-bracket[545,546] whitespace[546,547] ident[547,552] colon[552,553] ident[553,556] whitespace[556,557] comment[557,568|559,566|557,559]/* whitespace[568,569] comment[569,581|571,579|569,571]/* whitespace[581,582] comment[582,593|584,591|582,584]/* semicolon[593,594] whitespace[594,595] ident[595,600] colon[600,601] comment[601,612|603,610|601,603]/* whitespace[612,614] ident[614,615] whitespace[615,616] comment[616,628|618,626|616,618]/* semicolon[628,629] whitespace[629,630] right-curly-bracket[630,631] whitespace[631,632] ident[632,633] whitespace[633,634] left-curly-bracket[634,635] whitespace[635,636] ident[636,643] colon[643,644] string[644,659|645,658] whitespace[659,660] string[660,665|661,664] semicolon[665,666] whitespace[666,667] right-curly-bracket[667,668] whitespace[668,669] end=669
```

## parses: tree

```
Stylesheet[0,669]
  rules[0]: QualifiedRule[0,92] block[2,92]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,89] name="transform" name[4,13] value[14,89]
      value: Function[14,89] name="translate" name[14,23]
        value[0]: Whitespace[33,34] value="\n"
        value[1]: Whitespace[43,44] value="\n"
        value[2]: Dimension[55,59] name="px" value=10 integer name[57,59] value[55,57]
        value[3]: Whitespace[73,74] value="\n"
  rules[1]: QualifiedRule[93,202] block[95,202]
    prelude[0]: Ident[93,94] value="a"
    prelude[1]: Whitespace[94,95] value=" "
    declarations: Declaration[97,199] name="transform" name[97,106] value[107,199]
      value: Function[107,199] name="translate" name[107,116]
        value[0]: Whitespace[154,155] value="\n"
        value[1]: Whitespace[193,194] value="\n"
        value[2]: Dimension[194,198] name="px" value=10 integer name[196,198] value[194,196]
  rules[2]: QualifiedRule[203,295] block[205,295]
    prelude[0]: Ident[203,204] value="a"
    prelude[1]: Whitespace[204,205] value=" "
    declarations: Declaration[207,292] name="background" name[207,217] value[218,292]
      value: Function[218,292] name="linear-gradient" name[218,233]
        value[0]: Whitespace[245,246] value="\n"
        value[1]: Ident[258,261] value="red"
        value[2]: Comma[261,262] value=","
        value[3]: Whitespace[272,273] value="\n"
        value[4]: Ident[287,291] value="blue"
  rules[3]: AtRule[296,379] name="supports" name[297,305] block[377,379]
    prelude[0]: Whitespace[305,306] value=" "
    prelude[1]: SimpleBlock[306,376] value="("
      value[0]: Ident[327,334] value="display"
      value[1]: Colon[334,335] value=":"
      value[2]: Ident[354,358] value="flex"
    prelude[2]: Whitespace[376,377] value=" "
  rules[4]: AtRule[380,465] name="media" name[381,386] block[463,465]
    prelude[0]: Whitespace[386,387] value=" "
    prelude[1]: Ident[387,393] value="screen"
    prelude[2]: Whitespace[393,394] value=" "
    prelude[3]: Ident[394,397] value="and"
    prelude[4]: Whitespace[397,398] value=" "
    prelude[5]: SimpleBlock[398,462] value="("
      value[0]: Ident[417,426] value="min-width"
      value[1]: Colon[426,427] value=":"
      value[2]: Dimension[439,444] name="px" value=320 integer name[442,444] value[439,442]
    prelude[6]: Whitespace[462,463] value=" "
  rules[5]: AtRule[466,542] name="media" name[467,472] block[540,542]
    prelude[0]: Whitespace[472,473] value=" "
    prelude[1]: Whitespace[485,486] value=" "
    prelude[2]: Ident[486,492] value="screen"
    prelude[3]: Whitespace[492,493] value=" "
    prelude[4]: Ident[493,496] value="and"
    prelude[5]: Whitespace[496,497] value=" "
    prelude[6]: SimpleBlock[497,515] value="("
      value[0]: Ident[498,507] value="min-width"
      value[1]: Colon[507,508] value=":"
      value[2]: Whitespace[508,509] value=" "
      value[3]: Dimension[509,514] name="px" value=320 integer name[512,514] value[509,512]
    prelude[7]: Comma[515,516] value=","
    prelude[8]: Whitespace[516,517] value=" "
    prelude[9]: Ident[517,522] value="print"
    prelude[10]: Whitespace[522,523] value=" "
    prelude[11]: Ident[523,526] value="and"
    prelude[12]: Whitespace[526,527] value=" "
    prelude[13]: SimpleBlock[527,539] value="("
      value: Ident[528,538] value="monochrome"
    prelude[14]: Whitespace[539,540] value=" "
  rules[6]: QualifiedRule[543,631] block[545,631]
    prelude[0]: Ident[543,544] value="a"
    prelude[1]: Whitespace[544,545] value=" "
    declarations[0]: Declaration[547,593] name="color" name[547,552] value[553,556]
      value: Ident[553,556] value="red"
    declarations[1]: Declaration[595,628] name="--raw" name[595,600] value[614,615]
      value: Ident[614,615] value="X"
  rules[7]: QualifiedRule[632,668] block[634,668]
    prelude[0]: Ident[632,633] value="a"
    prelude[1]: Whitespace[633,634] value=" "
    declarations: Declaration[636,665] name="content" name[636,643] value[644,665]
      value[0]: String[644,659] value="/* literal */" value[645,658]
      value[1]: Whitespace[659,660] value=" "
      value[2]: String[660,665] value="a:b" value[661,664]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translate(
    /* one */ /* two */ /* three */ 10px /* tail one */ /* tail two */
  );
}
a {
  transform: translate(
    /* first very long leading comment */ /* second very long leading comment */
    10px
  );
}
a {
  background: linear-gradient(
    /* first */ /* second */ red,
    /* next */ /* next two */ blue
  );
}
@supports (
  /* before display */ display: /* value keyword */ flex /* after value */
) {
}
@media screen and (/* before width */min-width:/* number */320px/* after width */) {
}
@media /* header */ screen and (min-width: 320px), print and (monochrome) {
}
a {
  color: red /* first */ /* second */ /* third */;
  --raw: /* first */  X /* second */;
}
a {
  content: "/* literal */" "a:b";
}

```

## prints {"mode":"minify"}: code

```
a{color:red;--raw:X;content:"/* literal */""a:b";background:linear-gradient(red,blue);transform:translate(10px)}
```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
a {
  transform: translate(
    /* one */ /* two */ /* three */ 10px
      /* tail one */ /* tail two */
  );
}
a {
  transform: translate(
    /* first very long leading comment */
    /* second very long leading comment */
    10px
  );
}
a {
  background: linear-gradient(
    /* first */ /* second */ red,
    /* next */ /* next two */ blue
  );
}
@supports (
  /* before display */ display:
    /* value keyword */ flex
    /* after value */
) {
}
@media screen and (/* before width */min-width:/* number */320px/* after width */) {
}
@media /* header */ screen and (min-width: 320px),
  print and (monochrome) {
}
a {
  color: red
    /* first */ /* second */ /* third */;
  --raw: /* first */  X /* second */;
}
a {
  content: "/* literal */" "a:b";
}

```

## prints {"mode":"beautify","printWidth":120,"source":"input.css"}: code

```
a {
  transform: translate(/* one */ /* two */ /* three */ 10px /* tail one */ /* tail two */);
}
a {
  transform: translate(/* first very long leading comment */ /* second very long leading comment */ 10px);
}
a {
  background: linear-gradient(/* first */ /* second */ red, /* next */ /* next two */ blue);
}
@supports (/* before display */ display: /* value keyword */ flex /* after value */) {
}
@media screen and (/* before width */min-width:/* number */320px/* after width */) {
}
@media /* header */ screen and (min-width: 320px), print and (monochrome) {
}
a {
  color: red /* first */ /* second */ /* third */;
  --raw: /* first */  X /* second */;
}
a {
  content: "/* literal */" "a:b";
}

```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
a {
    transform: translate(
        /* one */ /* two */ /* three */
        10px /* tail one */
            /* tail two */
    );
}
a {
    transform: translate(
        /* first very long leading comment */
        /* second very long leading comment */
        10px
    );
}
a {
    background: linear-gradient(
        /* first */ /* second */ red,
        /* next */ /* next two */ blue
    );
}
@supports (
    /* before display */ display:
        /* value keyword */ flex
        /* after value */
) {
}
@media screen and (/* before width */min-width:/* number */320px/* after width */) {
}
@media /* header */ screen and (min-width: 320px),
    print and (monochrome) {
}
a {
    color: red
        /* first */ /* second */
        /* third */;
    --raw: /* first */  X /* second */;
}
a {
    content: "/* literal */" "a:b";
}

```

## prints {"mode":"beautify","transforms":{"comments":false},"source":"input.css"}: code

```
a {
  transform: translate(10px);
}
a {
  transform: translate(10px);
}
a {
  background: linear-gradient(red, blue);
}
@supports (display: flex) {
}
@media screen and (min-width: 320px) {
}
@media screen and (min-width: 320px), print and (monochrome) {
}
a {
  color: red;
  --raw: X;
}
a {
  content: "/* literal */" "a:b";
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
a{color:red;--raw:X;content:"/* literal */""a:b";background:linear-gradient(red,blue);transform:translate(10px)}
```

## prints {"mode":"copy"}: code

```
a { transform:translate(/* one */
/* two */
/* three */10px/* tail one */
/* tail two */); }
a { transform:translate(/* first very long leading comment */
/* second very long leading comment */
10px); }
a { background:linear-gradient(/* first */
/* second */red,/* next */
/* next two */blue); }
@supports (/* before display */display:/* value keyword */flex/* after value */) {}
@media screen and (/* before width */min-width:/* number */320px/* after width */) {}
@media /* header */ screen and (min-width: 320px), print and (monochrome) {}
a { color:red /* first */
/* second */
/* third */; --raw:/* first */  X /* second */; }
a { content:"/* literal */" "a:b"; }

```
