## tokenizes: tokens

```
comment[0,13|2,11|0,2]/* ident[13,14] comment[14,27|16,25|14,16]/* whitespace[27,28] left-curly-bracket[28,29] whitespace[29,31] comment[31,44|33,42|31,33]/* ident[44,49] comment[49,62|51,60|49,51]/* colon[62,63] comment[63,76|65,74|63,65]/* ident[76,79] comment[79,92|81,90|79,81]/* semicolon[92,93] whitespace[93,94] right-curly-bracket[94,95] whitespace[95,97] comment[97,121|99,119|97,99]/* whitespace[121,122] comment[122,126|124,124|122,124]/* whitespace[126,127] comment[127,132|129,130|127,129]/* whitespace[132,133] ident[133,136] whitespace[136,137] left-curly-bracket[137,138] whitespace[138,140] comment[140,152|142,150|140,142]/* whitespace[152,154] ident[154,159] colon[159,160] whitespace[160,161] ident[161,166] semicolon[166,167] whitespace[167,169] comment[169,182|171,180|169,171]/* whitespace[182,184] ident[184,194] colon[194,195] whitespace[195,196] ident[196,199] semicolon[199,200] whitespace[200,202] comment[202,211|204,209|202,204]/* whitespace[211,212] right-curly-bracket[212,213] whitespace[213,214] comment[214,221|216,219|214,216]/* whitespace[221,223] ident[223,224] whitespace[224,225] left-curly-bracket[225,226] whitespace[226,228] ident[228,233] colon[233,234] whitespace[234,235] ident[235,240] semicolon[240,241] whitespace[241,243] comment[243,250|245,248|243,245]/* whitespace[250,251] right-curly-bracket[251,252] whitespace[252,254] at-keyword[254,260|255,260] comment[260,273|262,271|260,262]/* ident[273,279] comment[279,292|281,290|279,281]/* left-curly-bracket[292,293] right-curly-bracket[293,294] whitespace[294,295] at-keyword[295,301|296,301] whitespace[301,302] comment[302,315|304,313|302,304]/* whitespace[315,316] ident[316,322] whitespace[322,323] comment[323,336|325,334|323,325]/* whitespace[336,337] left-curly-bracket[337,338] right-curly-bracket[338,339] whitespace[339,341] comment[341,350|343,348|341,343]/* whitespace[350,351] comment[351,361|353,359|351,353]/* whitespace[361,362] comment[362,374|364,372|362,364]/* whitespace[374,375] comment[375,386|377,384|375,377]/* whitespace[386,387] comment[387,417|389,415|387,389]/* whitespace[417,418] comment[418,457|420,455|418,420]/* whitespace[457,458] comment[458,471|460,469|458,460]/* comment[471,484|473,482|471,473]/* whitespace[484,486] comment[486,499|488,497|486,488]/* comment[499,512|501,510|499,501]/* whitespace[512,513] comment[513,517|515,515|513,515]/* whitespace[517,518] comment[518,523|520,521|518,520]/* whitespace[523,524] comment[524,529|526,527|524,526]/* whitespace[529,530] comment[530,534|532,532|530,532]/* comment[534,538|536,536|534,536]/* whitespace[538,539] comment[539,543|541,541|539,541]/* comment[543,547|545,545|543,545]/* comment[547,552|549,550|547,549]/* whitespace[552,553] comment[553,557|555,555|553,555]/* comment[557,561|559,559|557,559]/* comment[561,568|563,566|561,563]/* comment[568,572|570,570|568,570]/* comment[572,576|574,574|572,574]/* whitespace[576,577] delim[577,578] comment[578,587|580,585|578,580]/* comment[587,597|589,595|587,589]/* ident[597,598] whitespace[598,599] left-curly-bracket[599,600] whitespace[600,601] ident[601,611] colon[611,612] whitespace[612,613] ident[613,616] semicolon[616,617] whitespace[617,618] right-curly-bracket[618,619] whitespace[619,621] comment[621,629|623,627|621,623]/* whitespace[629,631] end=631
```

## parses: tree

```
Stylesheet[13,631]
  rules[0]: QualifiedRule[13,95] block[28,95]
    prelude[0]: Ident[13,14] value="a"
    prelude[1]: Whitespace[27,28] value="\n"
    declarations: Declaration[44,92] name="color" name[44,49] value[76,79]
      value: Ident[76,79] value="red"
  rules[1]: QualifiedRule[133,213] block[137,213]
    prelude[0]: Ident[133,136] value="div"
    prelude[1]: Whitespace[136,137] value=" "
    declarations[0]: Declaration[154,166] name="color" name[154,159] value[161,166]
      value: Ident[161,166] value="black"
    declarations[1]: Declaration[184,199] name="background" name[184,194] value[196,199]
      value: Ident[196,199] value="red"
  rules[2]: QualifiedRule[223,252] block[225,252]
    prelude[0]: Ident[223,224] value="a"
    prelude[1]: Whitespace[224,225] value=" "
    declarations: Declaration[228,240] name="color" name[228,233] value[235,240]
      value: Ident[235,240] value="black"
  rules[3]: AtRule[254,294] name="media" name[255,260] block[292,294]
    prelude: Ident[273,279] value="screen"
  rules[4]: AtRule[295,339] name="media" name[296,301] block[337,339]
    prelude[0]: Whitespace[301,302] value=" "
    prelude[1]: Whitespace[315,316] value=" "
    prelude[2]: Ident[316,322] value="screen"
    prelude[3]: Whitespace[322,323] value=" "
    prelude[4]: Whitespace[336,337] value=" "
  rules[5]: QualifiedRule[577,619] block[599,619]
    prelude[0]: Delim[577,578] value="."
    prelude[1]: Ident[597,598] value="a"
    prelude[2]: Whitespace[598,599] value=" "
    declarations: Declaration[601,616] name="background" name[601,611] value[613,616]
      value: Ident[613,616] value="red"
```

## prints {"mode":"beautify"}: code

```
/* comment */
a/* comment */ {
  /* comment */
  color/* comment */:/* comment */ red /* comment */;
}

/* a { color: black } */
/**/
/* */
div {
  /* inside */
  color: black;
  /* between */
  background: red;
  /* end */
}
/* b */

a {
  color: black;
  /* c */
}

@media /* comment */screen/* comment */ {
}
@media /* comment */ screen /* comment */ {
}

/*!test*/
/*!te
st*/
/*!te


st*/
/*!te**st*/
/****************************/
/*************** FOO *****************/
/* comment */ /* comment */

/* comment */ /* comment */
/**/
/*a*/
/*
*/
/**/ /**/
/**/ /**/ /*a*/
/**/ /**/ /* a */ /**/ /**/
./**test*//**test**/a {
  background: red;
}

/**

 */

```

## prints {"mode":"minify"}: code

```
div{color:#000;background:red}a{color:#000}/*!test*//*!te
st*//*!te


st*//*!te**st*/.a{background:red}
```

## prints {"mode":"copy"}: code

```
/* comment */a/* comment */
{
	/* comment */color/* comment */:/* comment */red/* comment */;
}

/* a { color: black } */
/**/
/* */
div {
	/* inside */
	color: black;
	/* between */
	background: red;
	/* end */
}
/* b */

a {
	color: black;
	/* c */
}

@media/* comment */screen/* comment */{}
@media /* comment */ screen /* comment */ {}

/*!test*/
/*!te
st*/
/*!te


st*/
/*!te**st*/
/****************************/
/*************** FOO *****************/
/* comment *//* comment */

/* comment *//* comment */
/**/
/*a*/
/*
*/
/**//**/
/**//**//*a*/
/**//**//* a *//**//**/
./**test*//**test**/a { background: red; }

/**

 */


```
