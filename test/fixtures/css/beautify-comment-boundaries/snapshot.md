## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,11] comment[11,19|13,17|11,13]/* colon[19,20] comment[20,29|22,27|20,22]/* ident[29,33] comment[33,41|35,39|33,35]/* semicolon[41,42] whitespace[42,45] ident[45,54] colon[54,55] whitespace[55,56] comment[56,66|58,64|56,58]/* whitespace[66,69] comment[69,81|71,79|69,71]/* whitespace[81,84] comment[84,95|86,93|84,86]/* function[95,105|95,104] comment[105,116|107,114|105,107]/* whitespace[116,117] comment[117,129|119,127|117,119]/* whitespace[129,130] comment[130,141|132,139|130,132]/* whitespace[141,142] dimension[142,146|142,144|144,146]integer whitespace[146,147] comment[147,159|149,157|147,149]/* whitespace[159,160] comment[160,171|162,169|160,162]/* whitespace[171,172] comment[172,183|174,181|172,174]/* right-parenthesis[183,184] whitespace[184,185] comment[185,196|187,194|185,187]/* whitespace[196,197] comment[197,206|199,204|197,199]/* semicolon[206,207] whitespace[207,210] ident[210,216] colon[216,217] comment[217,236|219,234|217,219]/* function[236,241|236,240] dimension[241,245|241,243|243,245]integer right-parenthesis[245,246] semicolon[246,247] whitespace[247,248] right-curly-bracket[248,249] whitespace[249,250] at-keyword[250,256|251,256] whitespace[256,257] comment[257,262|259,260|257,259]/* ident[262,268] comment[268,273|270,271|268,270]/* ident[273,276] comment[276,281|278,279|276,278]/* left-parenthesis[281,282] comment[282,287|284,285|282,284]/* whitespace[287,288] ident[288,297] whitespace[297,298] comment[298,303|300,301|298,300]/* colon[303,304] whitespace[304,305] comment[305,310|307,308|305,307]/* whitespace[310,311] dimension[311,314|311,312|312,314]integer whitespace[314,315] comment[315,320|317,318|315,317]/* right-parenthesis[320,321] comment[321,326|323,324|321,323]/* whitespace[326,327] left-curly-bracket[327,328] whitespace[328,329] ident[329,330] whitespace[330,331] left-curly-bracket[331,332] whitespace[332,333] ident[333,334] colon[334,335] whitespace[335,336] ident[336,337] semicolon[337,338] whitespace[338,339] right-curly-bracket[339,340] whitespace[340,341] right-curly-bracket[341,342] whitespace[342,343] at-keyword[343,352|344,352] whitespace[352,353] left-parenthesis[353,354] comment[354,362|356,360|354,356]/* ident[362,367] whitespace[367,368] comment[368,376|370,374|368,370]/* whitespace[376,377] colon[377,378] whitespace[378,379] comment[379,388|381,386|379,381]/* function[388,392|388,391] whitespace[392,393] ident[393,396] whitespace[396,397] comma[397,398] whitespace[398,399] string[399,402|400,401] whitespace[402,403] string[403,406|404,405] whitespace[406,407] right-parenthesis[407,408] whitespace[408,410] number[410,413]number whitespace[413,414] comment[414,423|416,421|414,416]/* right-parenthesis[423,424] whitespace[424,425] left-curly-bracket[425,426] whitespace[426,427] ident[427,428] whitespace[428,429] left-curly-bracket[429,430] whitespace[430,431] ident[431,432] colon[432,433] whitespace[433,434] ident[434,435] semicolon[435,436] whitespace[436,437] right-curly-bracket[437,438] whitespace[438,439] right-curly-bracket[439,440] whitespace[440,441] end=441
```

## parses: tree

```
Stylesheet[0,441]
  rules[0]: QualifiedRule[0,249] block[2,249]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[6,41] name="color" name[6,11] value[29,33]
      value: Ident[29,33] value="blue"
    declarations[1]: Declaration[45,206] name="transform" name[45,54] value[95,184]
      value: Function[95,184] name="translate" name[95,104]
        value[0]: Whitespace[116,117] value=" "
        value[1]: Whitespace[129,130] value=" "
        value[2]: Whitespace[141,142] value=" "
        value[3]: Dimension[142,146] name="px" value=10 integer name[144,146] value[142,144]
        value[4]: Whitespace[146,147] value=" "
        value[5]: Whitespace[159,160] value=" "
        value[6]: Whitespace[171,172] value=" "
    declarations[2]: Declaration[210,246] name="margin" name[210,216] value[236,246]
      value: Function[236,246] name="func" name[236,240]
        value: Dimension[241,245] name="px" value=10 integer name[243,245] value[241,243]
  rules[1]: AtRule[250,342] name="media" name[251,256] block[327,342]
    prelude[0]: Whitespace[256,257] value=" "
    prelude[1]: Ident[262,268] value="screen"
    prelude[2]: Ident[273,276] value="and"
    prelude[3]: SimpleBlock[281,321] value="("
      value[0]: Whitespace[287,288] value=" "
      value[1]: Ident[288,297] value="min-width"
      value[2]: Whitespace[297,298] value=" "
      value[3]: Colon[303,304] value=":"
      value[4]: Whitespace[304,305] value=" "
      value[5]: Whitespace[310,311] value=" "
      value[6]: Dimension[311,314] name="px" value=1 integer name[312,314] value[311,312]
      value[7]: Whitespace[314,315] value=" "
    prelude[4]: Whitespace[326,327] value=" "
    rules: QualifiedRule[329,340] block[331,340]
      prelude[0]: Ident[329,330] value="a"
      prelude[1]: Whitespace[330,331] value=" "
      declarations: Declaration[333,337] name="x" name[333,334] value[336,337]
        value: Ident[336,337] value="y"
  rules[2]: AtRule[343,440] name="supports" name[344,352] block[425,440]
    prelude[0]: Whitespace[352,353] value=" "
    prelude[1]: SimpleBlock[353,424] value="("
      value[0]: Ident[362,367] value="--foo"
      value[1]: Whitespace[367,368] value=" "
      value[2]: Whitespace[376,377] value=" "
      value[3]: Colon[377,378] value=":"
      value[4]: Whitespace[378,379] value=" "
      value[5]: Function[388,408] name="var" name[388,391]
        value[0]: Whitespace[392,393] value=" "
        value[1]: Ident[393,396] value="--x"
        value[2]: Whitespace[396,397] value=" "
        value[3]: Comma[397,398] value=","
        value[4]: Whitespace[398,399] value=" "
        value[5]: String[399,402] value="a" value[400,401]
        value[6]: Whitespace[402,403] value=" "
        value[7]: String[403,406] value="b" value[404,405]
        value[8]: Whitespace[406,407] value=" "
      value[6]: Whitespace[408,410] value="  "
      value[7]: Number[410,413] value=1 value[410,413]
      value[8]: Whitespace[413,414] value=" "
    prelude[2]: Whitespace[424,425] value=" "
    rules: QualifiedRule[427,438] block[429,438]
      prelude[0]: Ident[427,428] value="a"
      prelude[1]: Whitespace[428,429] value=" "
      declarations: Declaration[431,435] name="x" name[431,432] value[434,435]
        value: Ident[434,435] value="y"
```

## prints {"mode":"beautify"}: code

```
a {
  color/*name*/:/*value*/ blue /*tail*/;
  transform: /* lead */
  /* second */
  /* third */ translate(
      /* first */ /* second */ /* third */ 10px /* fourth */ /* fifth */
        /* sixth */
    )
    /* after */ /* end */;
  margin:/* multi
   body */ func(10px);
}
@media /*a*/screen/*b*/and/*c*/(/*d*/ min-width /*e*/: /*f*/ 1px /*g*/) /*h*/ {
  a {
    x: y;
  }
}
@supports (/*lead*/--foo /*name*/: /*value*/var(--x, "a" "b")  1.0 /*after*/) {
  a {
    x: y;
  }
}

```

## prints {"mode":"minify"}: code

```
a{color:blue;margin:func(10px);transform:translate(10px)}@media screen and/**/(width>=1px){a{x:y}}@supports(--foo:var(--x,"a" "b") 1.0){a{x:y}}
```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
a {
  color/*name*/:/*value*/ blue /*tail*/;
  transform: /* lead */
  /* second */
  /* third */ translate(
      /* first */ /* second */
      /* third */ 10px /* fourth */
        /* fifth */ /* sixth */
    )
    /* after */ /* end */;
  margin:/* multi
   body */ func(10px);
}
@media /*a*/screen/*b*/and/*c*/(/*d*/ min-width /*e*/: /*f*/ 1px /*g*/) /*h*/ {
  a {
    x: y;
  }
}
@supports (
  /*lead*/--foo /*name*/: /*value*/var(
    --x,
    "a" "b"
  )  1.0
    /*after*/
) {
  a {
    x: y;
  }
}

```

## prints {"mode":"beautify","printWidth":120,"source":"input.css"}: code

```
a {
  color/*name*/:/*value*/ blue /*tail*/;
  transform: /* lead */
  /* second */
  /* third */ translate(/* first */ /* second */ /* third */ 10px /* fourth */ /* fifth */ /* sixth */)
    /* after */ /* end */;
  margin:/* multi
   body */ func(10px);
}
@media /*a*/screen/*b*/and/*c*/(/*d*/ min-width /*e*/: /*f*/ 1px /*g*/) /*h*/ {
  a {
    x: y;
  }
}
@supports (/*lead*/--foo /*name*/: /*value*/var(--x, "a" "b")  1.0 /*after*/) {
  a {
    x: y;
  }
}

```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
a {
    color/*name*/:/*value*/ blue
        /*tail*/;
    transform: /* lead */
  /* second */
  /* third */ translate(
            /* first */ /* second */
            /* third */ 10px
                /* fourth */ /* fifth */
                /* sixth */
        )
        /* after */ /* end */;
    margin:/* multi
   body */ func(10px);
}
@media /*a*/screen/*b*/and/*c*/(/*d*/ min-width /*e*/: /*f*/ 1px /*g*/) /*h*/ {
    a {
        x: y;
    }
}
@supports (
    /*lead*/--foo /*name*/: /*value*/var(
        --x,
        "a" "b"
    )  1.0
        /*after*/
) {
    a {
        x: y;
    }
}

```

## prints {"mode":"beautify","transforms":{"comments":false},"source":"input.css"}: code

```
a {
  color: blue;
  transform: translate(10px);
  margin: func(10px);
}
@media screen and/**/(min-width: 1px) {
  a {
    x: y;
  }
}
@supports (/*lead*/--foo /*name*/ : /*value*/var(--x, "a" "b")  1.0 /*after*/) {
  a {
    x: y;
  }
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
a{color:blue;margin:func(10px);transform:translate(10px)}@media screen and/**/(width>=1px){a{x:y}}@supports(--foo:var(--x,"a" "b") 1.0){a{x:y}}
```

## prints {"mode":"copy"}: code

```
a {
  color/*name*/:/*value*/blue/*tail*/;
  transform: /* lead */
  /* second */
  /* third */translate(/* first */ /* second */ /* third */ 10px /* fourth */ /* fifth */ /* sixth */) /* after */ /* end */;
  margin:/* multi
   body */func(10px);
}
@media /*a*/screen/*b*/and/*c*/(/*d*/ min-width /*e*/: /*f*/ 1px /*g*/)/*h*/ { a { x: y; } }
@supports (/*lead*/--foo /*name*/ : /*value*/var( --x , "a" "b" )  1.0 /*after*/) { a { x: y; } }

```
