## tokenizes: tokens

```
comment[0,140|2,138|0,2]/* whitespace[140,141] delim[141,142] ident[142,143] whitespace[143,144] left-curly-bracket[144,145] whitespace[145,146] ident[146,158] colon[158,159] whitespace[159,160] function[160,165|160,164] number[165,166]integer right-parenthesis[166,167] whitespace[167,168] right-curly-bracket[168,169] whitespace[169,170] delim[170,171] ident[171,172] whitespace[172,173] left-curly-bracket[173,174] whitespace[174,175] ident[175,191] colon[191,192] whitespace[192,193] function[193,198|193,197] number[198,202]integer right-parenthesis[202,203] whitespace[203,204] right-curly-bracket[204,205] whitespace[205,206] delim[206,207] ident[207,208] whitespace[208,209] left-curly-bracket[209,210] whitespace[210,211] ident[211,228] colon[228,229] whitespace[229,230] function[230,235|230,234] number[235,238]number right-parenthesis[238,239] whitespace[239,240] right-curly-bracket[240,241] whitespace[241,242] delim[242,243] ident[243,244] whitespace[244,245] left-curly-bracket[245,246] whitespace[246,247] ident[247,266] colon[266,267] whitespace[267,268] function[268,273|268,272] number[273,277]integer right-parenthesis[277,278] whitespace[278,279] right-curly-bracket[279,280] whitespace[280,282] comment[282,404|284,402|282,284]/* whitespace[404,405] delim[405,406] ident[406,407] whitespace[407,408] left-curly-bracket[408,409] whitespace[409,410] ident[410,422] colon[422,423] whitespace[423,424] function[424,429|424,428] dimension[429,432|429,430|430,432]integer right-parenthesis[432,433] whitespace[433,434] right-curly-bracket[434,435] whitespace[435,436] delim[436,437] ident[437,438] whitespace[438,439] left-curly-bracket[439,440] whitespace[440,441] ident[441,453] colon[453,454] whitespace[454,455] function[455,460|455,459] dimension[460,463|460,461|461,463]integer whitespace[463,464] delim[464,465] whitespace[465,466] dimension[466,469|466,467|467,469]integer right-parenthesis[469,470] whitespace[470,471] right-curly-bracket[471,472] whitespace[472,473] delim[473,474] ident[474,475] whitespace[475,476] left-curly-bracket[476,477] whitespace[477,478] ident[478,485] colon[485,486] whitespace[486,487] function[487,492|487,491] number[492,495]number right-parenthesis[495,496] whitespace[496,497] right-curly-bracket[497,498] whitespace[498,499] delim[499,500] ident[500,501] whitespace[501,502] left-curly-bracket[502,503] whitespace[503,504] ident[504,511] colon[511,512] whitespace[512,513] function[513,518|513,517] number[518,519]integer right-parenthesis[519,520] whitespace[520,521] right-curly-bracket[521,522] whitespace[522,523] delim[523,524] ident[524,525] whitespace[525,526] left-curly-bracket[526,527] whitespace[527,528] ident[528,533] colon[533,534] whitespace[534,535] function[535,540|535,539] dimension[540,544|540,542|542,544]integer right-parenthesis[544,545] whitespace[545,546] right-curly-bracket[546,547] whitespace[547,548] end=548
```

## parses: tree

```
Stylesheet[140,548]
  rules[0]: QualifiedRule[141,169] block[144,169]
    prelude[0]: Delim[141,142] value="."
    prelude[1]: Ident[142,143] value="a"
    prelude[2]: Whitespace[143,144] value=" "
    declarations: Declaration[146,168] name="stroke-width" name[146,158] value[160,167]
      value: Function[160,167] name="calc" name[160,164]
        value: Number[165,166] value=2 integer value[165,166]
  rules[1]: QualifiedRule[170,205] block[173,205]
    prelude[0]: Delim[170,171] value="."
    prelude[1]: Ident[171,172] value="b"
    prelude[2]: Whitespace[172,173] value=" "
    declarations: Declaration[175,204] name="stroke-dasharray" name[175,191] value[193,203]
      value: Function[193,203] name="calc" name[193,197]
        value: Number[198,202] value=1000 integer value[198,202]
  rules[2]: QualifiedRule[206,241] block[209,241]
    prelude[0]: Delim[206,207] value="."
    prelude[1]: Ident[207,208] value="c"
    prelude[2]: Whitespace[208,209] value=" "
    declarations: Declaration[211,240] name="stroke-dashoffset" name[211,228] value[230,239]
      value: Function[230,239] name="calc" name[230,234]
        value: Number[235,238] value=1.5 value[235,238]
  rules[3]: QualifiedRule[242,280] block[245,280]
    prelude[0]: Delim[242,243] value="."
    prelude[1]: Ident[243,244] value="d"
    prelude[2]: Whitespace[244,245] value=" "
    declarations: Declaration[247,279] name="-webkit-perspective" name[247,266] value[268,278]
      value: Function[268,278] name="calc" name[268,272]
        value: Number[273,277] value=1000 integer value[273,277]
  rules[4]: QualifiedRule[405,435] block[408,435]
    prelude[0]: Delim[405,406] value="."
    prelude[1]: Ident[406,407] value="e"
    prelude[2]: Whitespace[407,408] value=" "
    declarations: Declaration[410,434] name="stroke-width" name[410,422] value[424,433]
      value: Function[424,433] name="calc" name[424,428]
        value: Dimension[429,432] name="px" value=2 integer name[430,432] value[429,430]
  rules[5]: QualifiedRule[436,472] block[439,472]
    prelude[0]: Delim[436,437] value="."
    prelude[1]: Ident[437,438] value="f"
    prelude[2]: Whitespace[438,439] value=" "
    declarations: Declaration[441,471] name="stroke-width" name[441,453] value[455,470]
      value: Function[455,470] name="calc" name[455,459]
        value[0]: Dimension[460,463] name="px" value=1 integer name[461,463] value[460,461]
        value[1]: Whitespace[463,464] value=" "
        value[2]: Delim[464,465] value="+"
        value[3]: Whitespace[465,466] value=" "
        value[4]: Dimension[466,469] name="px" value=1 integer name[467,469] value[466,467]
  rules[6]: QualifiedRule[473,498] block[476,498]
    prelude[0]: Delim[473,474] value="."
    prelude[1]: Ident[474,475] value="g"
    prelude[2]: Whitespace[475,476] value=" "
    declarations: Declaration[478,497] name="opacity" name[478,485] value[487,496]
      value: Function[487,496] name="calc" name[487,491]
        value: Number[492,495] value=0.5 value[492,495]
  rules[7]: QualifiedRule[499,522] block[502,522]
    prelude[0]: Delim[499,500] value="."
    prelude[1]: Ident[500,501] value="h"
    prelude[2]: Whitespace[501,502] value=" "
    declarations: Declaration[504,521] name="z-index" name[504,511] value[513,520]
      value: Function[513,520] name="calc" name[513,517]
        value: Number[518,519] value=2 integer value[518,519]
  rules[8]: QualifiedRule[523,547] block[526,547]
    prelude[0]: Delim[523,524] value="."
    prelude[1]: Ident[524,525] value="i"
    prelude[2]: Whitespace[525,526] value=" "
    declarations: Declaration[528,546] name="width" name[528,533] value[535,545]
      value: Function[535,545] name="calc" name[535,539]
        value: Dimension[540,544] name="px" value=10 integer name[542,544] value[540,542]
```

## prints {"mode":"beautify"}: code

```
/* A bare number these read as a length of their own, where Gecko refuses the
   same number inside a `calc()` — so the parentheses stay. */
.a {
  stroke-width: calc(2);
}
.b {
  stroke-dasharray: calc(1000);
}
.c {
  stroke-dashoffset: calc(1.5);
}
.d {
  -webkit-perspective: calc(1000);
}

/* The same properties with a unit, and properties that read a number as a
   number: the fold still writes those bare. */
.e {
  stroke-width: calc(2px);
}
.f {
  stroke-width: calc(1px + 1px);
}
.g {
  opacity: calc(0.5);
}
.h {
  z-index: calc(2);
}
.i {
  width: calc(10px);
}

```

## prints {"mode":"minify"}: code

```
.a{stroke-width:calc(2)}.b{stroke-dasharray:calc(1000)}.c{stroke-dashoffset:calc(1.5)}.d{-webkit-perspective:calc(1000)}.e,.f{stroke-width:2}.g{opacity:.5}.h{z-index:2}.i{width:10px}
```

## prints {"mode":"copy"}: code

```
/* A bare number these read as a length of their own, where Gecko refuses the
   same number inside a `calc()` — so the parentheses stay. */
.a { stroke-width: calc(2) }
.b { stroke-dasharray: calc(1000) }
.c { stroke-dashoffset: calc(1.5) }
.d { -webkit-perspective: calc(1000) }

/* The same properties with a unit, and properties that read a number as a
   number: the fold still writes those bare. */
.e { stroke-width: calc(2px) }
.f { stroke-width: calc(1px + 1px) }
.g { opacity: calc(0.5) }
.h { z-index: calc(2) }
.i { width: calc(10px) }

```
