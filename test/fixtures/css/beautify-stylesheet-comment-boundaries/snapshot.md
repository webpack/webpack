## tokenizes: tokens

```
comment[0,4|2,2|0,2]/* cdc[4,7] ident[7,8] whitespace[8,9] left-curly-bracket[9,10] right-curly-bracket[10,11] whitespace[11,12] comment[12,31|14,29|12,14]/* cdo[31,35] at-keyword[35,42|36,42] whitespace[42,43] string[43,50|44,49] semicolon[50,51] whitespace[51,52] ident[52,53] whitespace[53,54] left-curly-bracket[54,55] right-curly-bracket[55,56] cdc[56,59] comment[59,72|61,70|59,61]/* cdo[72,76] ident[76,77] whitespace[77,78] left-curly-bracket[78,79] right-curly-bracket[79,80] whitespace[80,81] comment[81,90|83,88|81,83]/* cdo[90,94] comment[94,103|96,101|94,96]/* cdc[103,106] comment[106,117|108,115|106,108]/* ident[117,118] whitespace[118,119] left-curly-bracket[119,120] right-curly-bracket[120,121] whitespace[121,122] cdo[122,126] comment[126,137|128,135|126,128]/* cdc[137,140] cdo[140,144] comment[144,156|146,154|144,146]/* cdc[156,159] at-keyword[159,165|160,165] whitespace[165,166] ident[166,172] whitespace[172,173] left-curly-bracket[173,174] right-curly-bracket[174,175] whitespace[175,176] at-keyword[176,182|177,182] whitespace[182,183] ident[183,189] whitespace[189,190] left-curly-bracket[190,191] whitespace[191,192] comment[192,196|194,194|192,194]/* cdc[196,199] ident[199,200] whitespace[200,201] left-curly-bracket[201,202] right-curly-bracket[202,203] whitespace[203,204] right-curly-bracket[204,205] whitespace[205,206] delim[206,207] ident[207,213] whitespace[213,214] left-curly-bracket[214,215] whitespace[215,218] ident[218,225] colon[225,226] whitespace[226,227] string[227,236|228,235] whitespace[236,237] string[237,243|238,242] semicolon[243,244] whitespace[244,247] ident[247,252] colon[252,253] comment[253,257|255,255|253,255]/* cdc[257,260] semicolon[260,261] whitespace[261,264] ident[264,273] colon[273,274] cdo[274,278] whitespace[278,279] cdc[279,282] semicolon[282,283] whitespace[283,284] right-curly-bracket[284,285] whitespace[285,286] at-keyword[286,294|287,294] whitespace[294,295] comment[295,299|297,297|295,297]/* cdc[299,302] semicolon[302,303] whitespace[303,304] delim[304,305] ident[305,309] whitespace[309,310] left-curly-bracket[310,311] right-curly-bracket[311,312] cdo[312,316] comment[316,326|318,324|316,318]/* cdc[326,329] whitespace[329,330] end=330
```

## parses: tree

```
Stylesheet[4,330]
  rules[0]: QualifiedRule[7,11] block[9,11]
    prelude[0]: Ident[7,8] value="a"
    prelude[1]: Whitespace[8,9] value=" "
  rules[1]: AtRule[35,50] name="import" name[36,42]
    prelude[0]: Whitespace[42,43] value=" "
    prelude[1]: String[43,50] value="x.css" value[44,49]
  rules[2]: QualifiedRule[52,56] block[54,56]
    prelude[0]: Ident[52,53] value="b"
    prelude[1]: Whitespace[53,54] value=" "
  rules[3]: QualifiedRule[76,80] block[78,80]
    prelude[0]: Ident[76,77] value="c"
    prelude[1]: Whitespace[77,78] value=" "
  rules[4]: QualifiedRule[117,121] block[119,121]
    prelude[0]: Ident[117,118] value="d"
    prelude[1]: Whitespace[118,119] value=" "
  rules[5]: AtRule[159,175] name="media" name[160,165] block[173,175]
    prelude[0]: Whitespace[165,166] value=" "
    prelude[1]: Ident[166,172] value="screen"
    prelude[2]: Whitespace[172,173] value=" "
  rules[6]: AtRule[176,205] name="media" name[177,182] block[190,205]
    prelude[0]: Whitespace[182,183] value=" "
    prelude[1]: Ident[183,189] value="screen"
    prelude[2]: Whitespace[189,190] value=" "
    rules: QualifiedRule[196,203] block[201,203]
      prelude[0]: CDC[196,199] value="-->"
      prelude[1]: Ident[199,200] value="a"
      prelude[2]: Whitespace[200,201] value=" "
  rules[7]: QualifiedRule[206,285] block[214,285]
    prelude[0]: Delim[206,207] value="."
    prelude[1]: Ident[207,213] value="tokens"
    prelude[2]: Whitespace[213,214] value=" "
    declarations[0]: Declaration[218,243] name="content" name[218,225] value[227,243]
      value[0]: String[227,236] value="/**/-->" value[228,235]
      value[1]: Whitespace[236,237] value=" "
      value[2]: String[237,243] value="<!--" value[238,242]
    declarations[1]: Declaration[247,260] name="--raw" name[247,252] value[257,260]
      value: CDC[257,260] value="-->"
    declarations[2]: Declaration[264,282] name="--markers" name[264,273] value[274,282]
      value[0]: CDO[274,278] value="<!--"
      value[1]: Whitespace[278,279] value=" "
      value[2]: CDC[279,282] value="-->"
  rules[8]: AtRule[286,302] name="unknown" name[287,294]
    prelude[0]: Whitespace[294,295] value=" "
    prelude[1]: CDC[299,302] value="-->"
  rules[9]: QualifiedRule[304,312] block[310,312]
    prelude[0]: Delim[304,305] value="."
    prelude[1]: Ident[305,309] value="last"
    prelude[2]: Whitespace[309,310] value=" "
```

## prints {"mode":"beautify"}: code

```
/**/
a {
}
/* before import */
@import "x.css";
b {
} /* between */
c {
}
/* one */ /* two */ /* three */
d {
}
/* first */ /* second */
@media screen {
}
@media screen {
  /**/
  -->a {
  }
}
.tokens {
  content: "/**/-->" "<!--";
  --raw: /**/-->;
  --markers: <!-- -->;
}
@unknown /**/-->;
.last {
} /* tail */

```

## prints {"mode":"minify"}: code

```
@import "x.css";.tokens{content:"/**/-->""<!--";--raw:-->;--markers:<!-- -->}@unknown -->;
```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
/**/
a {
}
/* before import */
@import "x.css";
b {
} /* between */
c {
}
/* one */ /* two */ /* three */
d {
}
/* first */ /* second */
@media screen {
}
@media screen {
    /**/
    -->a {
    }
}
.tokens {
    content: "/**/-->" "<!--";
    --raw: /**/-->;
    --markers: <!-- -->;
}
@unknown /**/-->;
.last {
} /* tail */

```

## prints {"mode":"beautify","transforms":{"comments":false},"source":"input.css"}: code

```
a {
}
@import "x.css";
b {
}
c {
}
d {
}
@media screen {
}
@media screen {
  -->a {
  }
}
.tokens {
  content: "/**/-->" "<!--";
  --raw: -->;
  --markers: <!-- -->;
}
@unknown -->;
.last {
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
@import "x.css";.tokens{content:"/**/-->""<!--";--raw:-->;--markers:<!-- -->}@unknown -->;
```

## prints {"mode":"copy"}: code

```
/**/-->a {}
/* before import */<!--@import "x.css";
b {}-->/* between */<!--c {}
/* one */<!--/* two */-->/* three */d {}
<!--/* first */--><!--/* second */-->@media screen {}
@media screen { /**/-->a {} }
.tokens {
  content: "/**/-->" "<!--";
  --raw:/**/-->;
  --markers:<!-- -->;
}
@unknown /**/-->;
.last {}<!--/* tail */-->

```
