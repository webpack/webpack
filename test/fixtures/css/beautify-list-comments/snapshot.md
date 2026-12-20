## tokenizes: tokens

```
delim[0,1] ident[1,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,11] ident[11,21] colon[21,22] function[22,38|22,37] ident[38,42] comma[42,43] ident[43,46] whitespace[46,47] percentage[47,51|47,50]integer right-parenthesis[51,52] comma[52,53] comment[53,66|55,64|53,55]/* whitespace[66,67] function[67,93|67,92] dimension[93,98|93,95|95,98]integer comma[98,99] ident[99,103] comma[103,104] ident[104,110] whitespace[110,111] dimension[111,115|111,113|113,115]integer comma[115,116] ident[116,121] whitespace[121,122] dimension[122,126|122,124|124,126]integer comma[126,127] ident[127,131] whitespace[131,132] dimension[132,136|132,134|134,136]integer right-parenthesis[136,137] comma[137,138] function[138,154|138,153] ident[154,159] comma[159,160] ident[160,165] right-parenthesis[165,166] semicolon[166,167] whitespace[167,168] right-curly-bracket[168,169] whitespace[169,170] delim[170,171] ident[171,176] comma[176,177] whitespace[177,178] comment[178,195|180,193|178,180]/* whitespace[195,196] delim[196,197] ident[197,203] comma[203,204] delim[204,205] ident[205,210] whitespace[210,211] left-curly-bracket[211,212] whitespace[212,213] ident[213,218] colon[218,219] ident[219,222] semicolon[222,223] whitespace[223,224] right-curly-bracket[224,225] whitespace[225,226] delim[226,227] ident[227,233] whitespace[233,234] left-curly-bracket[234,235] whitespace[235,236] ident[236,243] whitespace[243,244] comment[244,254|246,252|244,246]/* whitespace[254,255] colon[255,256] whitespace[256,257] comment[257,268|259,266|257,259]/* whitespace[268,269] dimension[269,273|269,271|271,273]integer whitespace[273,274] comment[274,286|276,284|274,276]/* whitespace[286,287] dimension[287,291|287,289|289,291]integer whitespace[291,292] comment[292,309|294,307|292,294]/* delim[309,310] comment[310,320|312,318|310,312]/* ident[320,329] comment[329,338|331,336|329,331]/* semicolon[338,339] whitespace[339,340] right-curly-bracket[340,341] whitespace[341,342] at-keyword[342,349|343,349] whitespace[349,350] comment[350,359|352,357|350,352]/* whitespace[359,360] function[360,364|360,363] string[364,379|365,378] right-parenthesis[379,380] whitespace[380,381] comment[381,392|383,390|381,383]/* whitespace[392,393] ident[393,398] whitespace[398,399] comment[399,408|401,406|399,401]/* semicolon[408,409] whitespace[409,410] delim[410,411] ident[411,417] whitespace[417,418] left-curly-bracket[418,419] whitespace[419,420] ident[420,427] colon[427,428] ident[428,429] comment[429,440|431,438|429,431]/* ident[440,441] semicolon[441,442] whitespace[442,443] ident[443,448] colon[448,449] function[449,453|449,452] ident[453,460] comma[460,461] comment[461,475|463,473|461,463]/* dimension[475,478|475,476|476,478]integer right-parenthesis[478,479] semicolon[479,480] whitespace[480,481] right-curly-bracket[481,482] whitespace[482,484] delim[484,485] ident[485,491] whitespace[491,492] left-curly-bracket[492,493] whitespace[493,494] ident[494,510] colon[510,511] function[511,527|511,526] ident[527,531] comma[531,532] ident[532,535] right-parenthesis[535,536] comma[536,537] whitespace[537,538] comment[538,556|540,554|538,540]/* whitespace[556,557] function[557,583|557,582] dimension[583,588|583,585|585,588]integer comma[588,589] ident[589,593] comma[593,594] ident[594,600] whitespace[600,601] dimension[601,605|601,603|603,605]integer comma[605,606] ident[606,611] whitespace[611,612] dimension[612,616|612,614|614,616]integer comma[616,617] ident[617,621] whitespace[621,622] dimension[622,626|622,624|624,626]integer right-parenthesis[626,627] comma[627,628] function[628,644|628,643] ident[644,649] comma[649,650] ident[650,655] right-parenthesis[655,656] semicolon[656,657] whitespace[657,658] right-curly-bracket[658,659] whitespace[659,660] at-keyword[660,666|661,666] whitespace[666,667] comment[667,684|669,682|667,669]/* whitespace[684,685] ident[685,691] whitespace[691,692] ident[692,695] whitespace[695,696] left-parenthesis[696,697] whitespace[697,698] ident[698,703] whitespace[703,704] colon[704,705] whitespace[705,706] dimension[706,709|706,707|707,709]integer whitespace[709,710] right-parenthesis[710,711] whitespace[711,712] left-curly-bracket[712,713] whitespace[713,714] delim[714,715] ident[715,716] colon[716,717] comment[717,734|719,732|717,719]/* ident[734,739] whitespace[739,740] left-curly-bracket[740,741] right-curly-bracket[741,742] whitespace[742,743] right-curly-bracket[743,744] whitespace[744,745] at-keyword[745,754|746,754] whitespace[754,755] comment[755,765|757,763|755,757]/* whitespace[765,766] left-parenthesis[766,767] ident[767,774] colon[774,775] ident[775,779] right-parenthesis[779,780] whitespace[780,781] ident[781,784] whitespace[784,785] comment[785,795|787,793|785,787]/* whitespace[795,796] left-parenthesis[796,797] ident[797,813] colon[813,814] percentage[814,816|814,815]integer whitespace[816,817] percentage[817,819|817,818]integer right-parenthesis[819,820] whitespace[820,821] left-curly-bracket[821,822] right-curly-bracket[822,823] whitespace[823,825] delim[825,826] ident[826,831] comma[831,832] whitespace[832,833] comment[833,844|835,842|833,835]/* whitespace[844,845] comment[845,857|847,855|845,847]/* whitespace[857,858] delim[858,859] ident[859,865] whitespace[865,866] left-curly-bracket[866,867] right-curly-bracket[867,868] whitespace[868,869] error[883,883]:eof-in-comment comment[869,883|871,883|869,871]/* end=883
```

## parses: tree

```
Stylesheet[0,883]
  rules[0]: QualifiedRule[0,169] block[9,169]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,8] value="texture"
    prelude[2]: Whitespace[8,9] value=" "
    declarations: Declaration[11,166] name="background" name[11,21] value[22,166]
      value[0]: Function[22,52] name="linear-gradient" name[22,37]
        value[0]: Ident[38,42] value="blue"
        value[1]: Comma[42,43] value=","
        value[2]: Ident[43,46] value="red"
        value[3]: Whitespace[46,47] value=" "
        value[4]: Percentage[47,51] value=100 integer value[47,50]
      value[1]: Comma[52,53] value=","
      value[2]: Whitespace[66,67] value=" "
      value[3]: Function[67,137] name="repeating-linear-gradient" name[67,92]
        value[0]: Dimension[93,98] name="deg" value=90 integer name[95,98] value[93,95]
        value[1]: Comma[98,99] value=","
        value[2]: Ident[99,103] value="pink"
        value[3]: Comma[103,104] value=","
        value[4]: Ident[104,110] value="yellow"
        value[5]: Whitespace[110,111] value=" "
        value[6]: Dimension[111,115] name="px" value=20 integer name[113,115] value[111,113]
        value[7]: Comma[115,116] value=","
        value[8]: Ident[116,121] value="green"
        value[9]: Whitespace[121,122] value=" "
        value[10]: Dimension[122,126] name="px" value=20 integer name[124,126] value[122,124]
        value[11]: Comma[126,127] value=","
        value[12]: Ident[127,131] value="pink"
        value[13]: Whitespace[131,132] value=" "
        value[14]: Dimension[132,136] name="px" value=40 integer name[134,136] value[132,134]
      value[4]: Comma[137,138] value=","
      value[5]: Function[138,166] name="linear-gradient" name[138,153]
        value[0]: Ident[154,159] value="white"
        value[1]: Comma[159,160] value=","
        value[2]: Ident[160,165] value="black"
  rules[1]: QualifiedRule[170,225] block[211,225]
    prelude[0]: Delim[170,171] value="."
    prelude[1]: Ident[171,176] value="first"
    prelude[2]: Comma[176,177] value=","
    prelude[3]: Whitespace[177,178] value=" "
    prelude[4]: Whitespace[195,196] value=" "
    prelude[5]: Delim[196,197] value="."
    prelude[6]: Ident[197,203] value="second"
    prelude[7]: Comma[203,204] value=","
    prelude[8]: Delim[204,205] value="."
    prelude[9]: Ident[205,210] value="third"
    prelude[10]: Whitespace[210,211] value=" "
    declarations: Declaration[213,222] name="color" name[213,218] value[219,222]
      value: Ident[219,222] value="red"
  rules[2]: QualifiedRule[226,341] block[234,341]
    prelude[0]: Delim[226,227] value="."
    prelude[1]: Ident[227,233] value="tokens"
    prelude[2]: Whitespace[233,234] value=" "
    declarations: Declaration[236,338] name="padding" important name[236,243] value[269,291]
      value[0]: Dimension[269,273] name="px" value=10 integer name[271,273] value[269,271]
      value[1]: Whitespace[273,274] value=" "
      value[2]: Whitespace[286,287] value=" "
      value[3]: Dimension[287,291] name="px" value=10 integer name[289,291] value[287,289]
  rules[3]: AtRule[342,408] name="import" name[343,349]
    prelude[0]: Whitespace[349,350] value=" "
    prelude[1]: Whitespace[359,360] value=" "
    prelude[2]: Function[360,380] name="url" name[360,363]
      value: String[364,379] value="fineprint.css" value[365,378]
    prelude[3]: Whitespace[380,381] value=" "
    prelude[4]: Whitespace[392,393] value=" "
    prelude[5]: Ident[393,398] value="print"
    prelude[6]: Whitespace[398,399] value=" "
  rules[4]: QualifiedRule[410,482] block[418,482]
    prelude[0]: Delim[410,411] value="."
    prelude[1]: Ident[411,417] value="opaque"
    prelude[2]: Whitespace[417,418] value=" "
    declarations[0]: Declaration[420,441] name="--value" name[420,427] value[428,441]
      value[0]: Ident[428,429] value="a"
      value[1]: Ident[440,441] value="b"
    declarations[1]: Declaration[443,479] name="width" name[443,448] value[449,479]
      value: Function[449,479] name="var" name[449,452]
        value[0]: Ident[453,460] value="--value"
        value[1]: Comma[460,461] value=","
        value[2]: Dimension[475,478] name="px" value=1 integer name[476,478] value[475,476]
  rules[5]: QualifiedRule[484,659] block[492,659]
    prelude[0]: Delim[484,485] value="."
    prelude[1]: Ident[485,491] value="layers"
    prelude[2]: Whitespace[491,492] value=" "
    declarations: Declaration[494,656] name="background-image" name[494,510] value[511,656]
      value[0]: Function[511,536] name="linear-gradient" name[511,526]
        value[0]: Ident[527,531] value="blue"
        value[1]: Comma[531,532] value=","
        value[2]: Ident[532,535] value="red"
      value[1]: Comma[536,537] value=","
      value[2]: Whitespace[537,538] value="\n"
      value[3]: Whitespace[556,557] value="\n"
      value[4]: Function[557,627] name="repeating-linear-gradient" name[557,582]
        value[0]: Dimension[583,588] name="deg" value=90 integer name[585,588] value[583,585]
        value[1]: Comma[588,589] value=","
        value[2]: Ident[589,593] value="pink"
        value[3]: Comma[593,594] value=","
        value[4]: Ident[594,600] value="yellow"
        value[5]: Whitespace[600,601] value=" "
        value[6]: Dimension[601,605] name="px" value=20 integer name[603,605] value[601,603]
        value[7]: Comma[605,606] value=","
        value[8]: Ident[606,611] value="green"
        value[9]: Whitespace[611,612] value=" "
        value[10]: Dimension[612,616] name="px" value=20 integer name[614,616] value[612,614]
        value[11]: Comma[616,617] value=","
        value[12]: Ident[617,621] value="pink"
        value[13]: Whitespace[621,622] value=" "
        value[14]: Dimension[622,626] name="px" value=40 integer name[624,626] value[622,624]
      value[5]: Comma[627,628] value=","
      value[6]: Function[628,656] name="linear-gradient" name[628,643]
        value[0]: Ident[644,649] value="white"
        value[1]: Comma[649,650] value=","
        value[2]: Ident[650,655] value="black"
  rules[6]: AtRule[660,744] name="MEDIA" name[661,666] block[712,744]
    prelude[0]: Whitespace[666,667] value=" "
    prelude[1]: Whitespace[684,685] value=" "
    prelude[2]: Ident[685,691] value="SCREEN"
    prelude[3]: Whitespace[691,692] value=" "
    prelude[4]: Ident[692,695] value="and"
    prelude[5]: Whitespace[695,696] value=" "
    prelude[6]: SimpleBlock[696,711] value="("
      value[0]: Whitespace[697,698] value=" "
      value[1]: Ident[698,703] value="width"
      value[2]: Whitespace[703,704] value=" "
      value[3]: Colon[704,705] value=":"
      value[4]: Whitespace[705,706] value=" "
      value[5]: Dimension[706,709] name="px" value=1 integer name[707,709] value[706,707]
      value[6]: Whitespace[709,710] value=" "
    prelude[7]: Whitespace[711,712] value=" "
    rules: QualifiedRule[714,742] block[740,742]
      prelude[0]: Delim[714,715] value="."
      prelude[1]: Ident[715,716] value="a"
      prelude[2]: Colon[716,717] value=":"
      prelude[3]: Ident[734,739] value="hover"
      prelude[4]: Whitespace[739,740] value=" "
  rules[7]: AtRule[745,823] name="supports" name[746,754] block[821,823]
    prelude[0]: Whitespace[754,755] value=" "
    prelude[1]: Whitespace[765,766] value=" "
    prelude[2]: SimpleBlock[766,780] value="("
      value[0]: Ident[767,774] value="display"
      value[1]: Colon[774,775] value=":"
      value[2]: Ident[775,779] value="grid"
    prelude[3]: Whitespace[780,781] value=" "
    prelude[4]: Ident[781,784] value="and"
    prelude[5]: Whitespace[784,785] value=" "
    prelude[6]: Whitespace[795,796] value=" "
    prelude[7]: SimpleBlock[796,820] value="("
      value[0]: Ident[797,813] value="transform-origin"
      value[1]: Colon[813,814] value=":"
      value[2]: Percentage[814,816] value=5 integer value[814,815]
      value[3]: Whitespace[816,817] value=" "
      value[4]: Percentage[817,819] value=5 integer value[817,818]
    prelude[8]: Whitespace[820,821] value=" "
  rules[8]: QualifiedRule[825,868] block[866,868]
    prelude[0]: Delim[825,826] value="."
    prelude[1]: Ident[826,831] value="first"
    prelude[2]: Comma[831,832] value=","
    prelude[3]: Whitespace[832,833] value="\n"
    prelude[4]: Whitespace[844,845] value="\n"
    prelude[5]: Whitespace[857,858] value="\n"
    prelude[6]: Delim[858,859] value="."
    prelude[7]: Ident[859,865] value="second"
    prelude[8]: Whitespace[865,866] value=" "
```

## prints {"mode":"beautify"}: code

```
.texture {
  background:
    linear-gradient(blue, red 100%),
    /* texture */
    repeating-linear-gradient(90deg, pink, yellow 20px, green 20px, pink 40px),
    linear-gradient(white, black);
}
.first, /* after comma */
.second,
.third {
  color: red;
}
.tokens {
  padding/* name */ : /* value */ 10px /* middle */ 10px
    /* before flag */ !/* flag */important/* end */;
}
@import /* url */ url("fineprint.css") /* media */ print /* end */;
.opaque {
  --value: a/* token */b;
  width: var(--value, /* fallback */ 1px);
}

.layers {
  background-image:
    linear-gradient(blue, red),
    /* KEEP TEXTURE */
    repeating-linear-gradient(90deg, pink, yellow 20px, green 20px, pink 40px),
    linear-gradient(white, black);
}
@media /* KEEP HEADER */ screen and (width: 1px) {
  .a:/* KEEP PSEUDO */hover {
  }
}
@supports /* test */ (display: grid) and /* next */ (transform-origin: 5% 5%) {
}

.first,
/* FIRST */
/* SECOND */
.second {
}
/* EOF COMMENT*/

```

## prints {"mode":"minify"}: code

```
.texture{background:linear-gradient(blue,red),repeating-linear-gradient(90deg,pink,#ff0 20px,green 20px,pink 40px),linear-gradient(#fff,#000)}.first,.second,.third{color:red}.tokens{padding:10px!important}@import url(fineprint.css) print;.opaque{--value:a b;width:var(--value,1px)}.layers{background-image:linear-gradient(blue,red),repeating-linear-gradient(90deg,pink,#ff0 20px,green 20px,pink 40px),linear-gradient(#fff,#000)}
```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
.texture {
  background:
    linear-gradient(blue, red 100%),
    /* texture */
    repeating-linear-gradient(
        90deg,
        pink,
        yellow 20px,
        green 20px,
        pink 40px
      ),
    linear-gradient(white, black);
}
.first, /* after comma */
.second,
.third {
  color: red;
}
.tokens {
  padding/* name */ : /* value */ 10px
      /* middle */ 10px
    /* before flag */ !/* flag */important/* end */;
}
@import /* url */ url("fineprint.css")
  /* media */ print /* end */;
.opaque {
  --value: a/* token */b;
  width: var(
    --value,
    /* fallback */ 1px
  );
}

.layers {
  background-image:
    linear-gradient(blue, red),
    /* KEEP TEXTURE */
    repeating-linear-gradient(
        90deg,
        pink,
        yellow 20px,
        green 20px,
        pink 40px
      ),
    linear-gradient(white, black);
}
@media /* KEEP HEADER */ screen and (width: 1px) {
  .a:/* KEEP PSEUDO */hover {
  }
}
@supports /* test */ (display: grid) and
  /* next */ (transform-origin: 5% 5%) {
}

.first,
/* FIRST */
/* SECOND */
.second {
}
/* EOF COMMENT*/

```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
.texture {
    background:
        linear-gradient(blue, red 100%),
        /* texture */
        repeating-linear-gradient(
                90deg,
                pink,
                yellow 20px,
                green 20px,
                pink 40px
            ),
        linear-gradient(white, black);
}
.first, /* after comma */
.second,
.third {
    color: red;
}
.tokens {
    padding/* name */ : /* value */ 10px
            /* middle */ 10px
        /* before flag */ !/* flag */important/* end */;
}
@import /* url */ url("fineprint.css")
    /* media */ print /* end */;
.opaque {
    --value: a/* token */b;
    width: var(
        --value,
        /* fallback */ 1px
    );
}

.layers {
    background-image:
        linear-gradient(blue, red),
        /* KEEP TEXTURE */
        repeating-linear-gradient(
                90deg,
                pink,
                yellow 20px,
                green 20px,
                pink 40px
            ),
        linear-gradient(white, black);
}
@media /* KEEP HEADER */ screen and (width: 1px) {
    .a:/* KEEP PSEUDO */hover {
    }
}
@supports /* test */ (display: grid) and
    /* next */ (transform-origin: 5% 5%) {
}

.first,
/* FIRST */
/* SECOND */
.second {
}
/* EOF COMMENT*/

```

## prints {"mode":"beautify","transforms":{"comments":false},"source":"input.css"}: code

```
.texture {
  background:
    linear-gradient(blue, red 100%),
    repeating-linear-gradient(90deg, pink, yellow 20px, green 20px, pink 40px),
    linear-gradient(white, black);
}
.first,
.second,
.third {
  color: red;
}
.tokens {
  padding: 10px 10px !important;
}
@import url("fineprint.css") print;
.opaque {
  --value: a/* token */b;
  width: var(--value, 1px);
}

.layers {
  background-image:
    linear-gradient(blue, red),
    repeating-linear-gradient(90deg, pink, yellow 20px, green 20px, pink 40px),
    linear-gradient(white, black);
}
@media screen and (width: 1px) {
  .a:hover {
  }
}
@supports (display: grid) and (transform-origin: 5% 5%) {
}

.first,
.second {
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
.texture{background:linear-gradient(blue,red),repeating-linear-gradient(90deg,pink,#ff0 20px,green 20px,pink 40px),linear-gradient(#fff,#000)}.first,.second,.third{color:red}.tokens{padding:10px!important}@import url(fineprint.css) print;.opaque{--value:a b;width:var(--value,1px)}.layers{background-image:linear-gradient(blue,red),repeating-linear-gradient(90deg,pink,#ff0 20px,green 20px,pink 40px),linear-gradient(#fff,#000)}
```

## prints {"mode":"copy"}: code

```
.texture { background:linear-gradient(blue,red 100%),/* texture */ repeating-linear-gradient(90deg,pink,yellow 20px,green 20px,pink 40px),linear-gradient(white,black); }
.first, /* after comma */ .second,.third { color:red; }
.tokens { padding /* name */ : /* value */ 10px /* middle */ 10px /* before flag */!/* flag */important/* end */; }
@import /* url */ url("fineprint.css") /* media */ print /* end */;
.opaque { --value:a/* token */b; width:var(--value,/* fallback */1px); }

.layers { background-image:linear-gradient(blue,red),
/* KEEP TEXTURE */
repeating-linear-gradient(90deg,pink,yellow 20px,green 20px,pink 40px),linear-gradient(white,black); }
@MEDIA /* KEEP HEADER */ SCREEN and ( width : 1px ) { .a:/* KEEP PSEUDO */hover {} }
@supports /* test */ (display:grid) and /* next */ (transform-origin:5% 5%) {}

.first,
/* FIRST */
/* SECOND */
.second {}
/* EOF COMMENT
```

## prints {"mode":"beautify","printWidth":120,"source":"input.css"}: code

```
.texture {
  background:
    linear-gradient(blue, red 100%),
    /* texture */ repeating-linear-gradient(90deg, pink, yellow 20px, green 20px, pink 40px),
    linear-gradient(white, black);
}
.first, /* after comma */
.second,
.third {
  color: red;
}
.tokens {
  padding/* name */ : /* value */ 10px /* middle */ 10px /* before flag */ !/* flag */important/* end */;
}
@import /* url */ url("fineprint.css") /* media */ print /* end */;
.opaque {
  --value: a/* token */b;
  width: var(--value, /* fallback */ 1px);
}

.layers {
  background-image:
    linear-gradient(blue, red),
    /* KEEP TEXTURE */ repeating-linear-gradient(90deg, pink, yellow 20px, green 20px, pink 40px),
    linear-gradient(white, black);
}
@media /* KEEP HEADER */ screen and (width: 1px) {
  .a:/* KEEP PSEUDO */hover {
  }
}
@supports /* test */ (display: grid) and /* next */ (transform-origin: 5% 5%) {
}

.first,
/* FIRST */
/* SECOND */
.second {
}
/* EOF COMMENT*/

```

## prints {"mode":"beautify","transforms":{"foldCase":false},"source":"input.css"}: code

```
.texture {
  background:
    linear-gradient(blue, red 100%),
    /* texture */
    repeating-linear-gradient(90deg, pink, yellow 20px, green 20px, pink 40px),
    linear-gradient(white, black);
}
.first, /* after comma */
.second,
.third {
  color: red;
}
.tokens {
  padding/* name */ : /* value */ 10px /* middle */ 10px
    /* before flag */ !/* flag */important/* end */;
}
@import /* url */ url("fineprint.css") /* media */ print /* end */;
.opaque {
  --value: a/* token */b;
  width: var(--value, /* fallback */ 1px);
}

.layers {
  background-image:
    linear-gradient(blue, red),
    /* KEEP TEXTURE */
    repeating-linear-gradient(90deg, pink, yellow 20px, green 20px, pink 40px),
    linear-gradient(white, black);
}
@MEDIA /* KEEP HEADER */ SCREEN and (width: 1px) {
  .a:/* KEEP PSEUDO */hover {
  }
}
@supports /* test */ (display: grid) and /* next */ (transform-origin: 5% 5%) {
}

.first,
/* FIRST */
/* SECOND */
.second {
}
/* EOF COMMENT*/

```

## parses: errors

```
error[883,883]:eof-in-comment
```
