## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] left-parenthesis[8,9] whitespace[9,11] ident[11,16] comma[16,17] ident[17,21] whitespace[21,23] right-parenthesis[23,24] semicolon[24,25] whitespace[25,26] at-keyword[26,33|27,33] whitespace[33,34] function[34,42|34,41] whitespace[42,44] ident[44,49] comma[49,50] ident[50,54] whitespace[54,56] right-parenthesis[56,57] semicolon[57,58] whitespace[58,59] at-keyword[59,66|60,66] whitespace[66,67] function[67,74|67,73] whitespace[74,75] ident[75,80] colon[80,81] number[81,82]integer whitespace[82,83] right-parenthesis[83,84] comma[84,85] ident[85,89] colon[89,90] ident[90,94] semicolon[94,95] whitespace[95,96] at-keyword[96,103|97,103] whitespace[103,104] function[104,110|104,109] whitespace[110,111] function[111,117|111,116] whitespace[117,118] string[118,123|119,122] ident[123,126] whitespace[126,127] right-parenthesis[127,128] whitespace[128,129] comma[129,130] whitespace[130,131] left-parenthesis[131,132] whitespace[132,133] ident[133,138] comma[138,139] ident[139,143] whitespace[143,144] right-parenthesis[144,145] whitespace[145,146] right-parenthesis[146,147] semicolon[147,148] whitespace[148,149] at-keyword[149,156|150,156] whitespace[156,157] function[157,165|157,164] whitespace[165,166] number[166,168]number whitespace[168,169] comma[169,170] whitespace[170,171] dimension[171,176|171,174|174,176]integer comma[176,177] whitespace[177,178] dimension[178,182|178,180|180,182]integer whitespace[182,183] right-parenthesis[183,184] semicolon[184,185] whitespace[185,186] at-keyword[186,193|187,193] whitespace[193,194] left-parenthesis[194,195] whitespace[195,196] number[196,198]number whitespace[198,199] right-parenthesis[199,200] semicolon[200,201] whitespace[201,202] at-keyword[202,209|203,209] whitespace[209,210] function[210,218|210,217] whitespace[218,219] comment[219,229|221,227|219,221]/* whitespace[229,230] string[230,235|231,234] whitespace[235,236] comment[236,246|238,244|236,238]/* whitespace[246,247] right-parenthesis[247,248] semicolon[248,249] whitespace[249,250] at-keyword[250,257|251,257] whitespace[257,258] left-parenthesis[258,259] whitespace[259,260] comment[260,270|262,268|260,262]/* whitespace[270,271] string[271,276|272,275] whitespace[276,277] comment[277,287|279,285|277,279]/* whitespace[287,288] right-parenthesis[288,289] semicolon[289,290] whitespace[290,291] at-keyword[291,298|292,298] whitespace[298,299] function[299,305|299,304] whitespace[305,306] function[306,310|306,309] string[310,323|311,322] right-parenthesis[323,324] comma[324,325] whitespace[325,326] function[326,332|326,331] whitespace[332,333] string[333,338|334,337] ident[338,342] whitespace[342,343] right-parenthesis[343,344] whitespace[344,345] right-parenthesis[345,346] semicolon[346,347] whitespace[347,348] at-keyword[348,355|349,355] whitespace[355,356] left-parenthesis[356,357] whitespace[357,359] right-parenthesis[359,360] whitespace[360,361] function[361,367|361,366] whitespace[367,369] right-parenthesis[369,370] semicolon[370,371] whitespace[371,372] at-keyword[372,379|373,379] whitespace[379,380] function[380,384|380,383] whitespace[384,385] ident[385,390] whitespace[390,391] comma[391,392] whitespace[392,393] left-parenthesis[393,394] whitespace[394,395] string[395,400|396,399] ident[400,404] whitespace[404,405] right-parenthesis[405,406] whitespace[406,407] right-parenthesis[407,408] semicolon[408,409] whitespace[409,410] at-keyword[410,417|411,417] whitespace[417,418] function[418,427|418,426] whitespace[427,429] ident[429,434] comma[434,435] ident[435,439] whitespace[439,440] right-parenthesis[440,441] semicolon[441,442] whitespace[442,443] at-keyword[443,450|444,450] whitespace[450,451] function[451,456|451,455] whitespace[456,458] ident[458,463] comma[463,464] ident[464,468] whitespace[468,470] right-parenthesis[470,471] whitespace[471,472] left-curly-bracket[472,473] whitespace[473,474] ident[474,479] colon[479,480] ident[480,483] semicolon[483,484] whitespace[484,485] right-curly-bracket[485,486] whitespace[486,487] at-keyword[487,494|488,494] whitespace[494,495] left-parenthesis[495,496] whitespace[496,497] string[497,500|498,499] whitespace[500,501] error[508,508]:eof-in-comment comment[501,508|503,508|501,503]/* end=508
```

## parses: tree

```
Stylesheet[0,508]
  rules[0]: AtRule[0,24] name="future" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: SimpleBlock[8,24] value="("
      value[0]: Whitespace[9,11] value="  "
      value[1]: Ident[11,16] value="alpha"
      value[2]: Comma[16,17] value=","
      value[3]: Ident[17,21] value="beta"
      value[4]: Whitespace[21,23] value="  "
  rules[1]: AtRule[26,57] name="future" name[27,33]
    prelude[0]: Whitespace[33,34] value=" "
    prelude[1]: Function[34,57] name="options" name[34,41]
      value[0]: Whitespace[42,44] value="  "
      value[1]: Ident[44,49] value="alpha"
      value[2]: Comma[49,50] value=","
      value[3]: Ident[50,54] value="beta"
      value[4]: Whitespace[54,56] value="  "
  rules[2]: AtRule[59,94] name="future" name[60,66]
    prelude[0]: Whitespace[66,67] value=" "
    prelude[1]: Function[67,84] name="option" name[67,73]
      value[0]: Whitespace[74,75] value=" "
      value[1]: Ident[75,80] value="count"
      value[2]: Colon[80,81] value=":"
      value[3]: Number[81,82] value=2 integer value[81,82]
      value[4]: Whitespace[82,83] value=" "
    prelude[2]: Comma[84,85] value=","
    prelude[3]: Ident[85,89] value="mode"
    prelude[4]: Colon[89,90] value=":"
    prelude[5]: Ident[90,94] value="dark"
  rules[3]: AtRule[96,147] name="future" name[97,103]
    prelude[0]: Whitespace[103,104] value=" "
    prelude[1]: Function[104,147] name="outer" name[104,109]
      value[0]: Whitespace[110,111] value=" "
      value[1]: Function[111,128] name="inner" name[111,116]
        value[0]: Whitespace[117,118] value=" "
        value[1]: String[118,123] value="one" value[119,122]
        value[2]: Ident[123,126] value="two"
        value[3]: Whitespace[126,127] value=" "
      value[2]: Whitespace[128,129] value=" "
      value[3]: Comma[129,130] value=","
      value[4]: Whitespace[130,131] value=" "
      value[5]: SimpleBlock[131,145] value="("
        value[0]: Whitespace[132,133] value=" "
        value[1]: Ident[133,138] value="alpha"
        value[2]: Comma[138,139] value=","
        value[3]: Ident[139,143] value="beta"
        value[4]: Whitespace[143,144] value=" "
      value[6]: Whitespace[145,146] value=" "
  rules[4]: AtRule[149,184] name="future" name[150,156]
    prelude[0]: Whitespace[156,157] value=" "
    prelude[1]: Function[157,184] name="options" name[157,164]
      value[0]: Whitespace[165,166] value=" "
      value[1]: Number[166,168] value=0.5 value[166,168]
      value[2]: Whitespace[168,169] value=" "
      value[3]: Comma[169,170] value=","
      value[4]: Whitespace[170,171] value=" "
      value[5]: Dimension[171,176] name="px" value=20 integer name[174,176] value[171,174]
      value[6]: Comma[176,177] value=","
      value[7]: Whitespace[177,178] value=" "
      value[8]: Dimension[178,182] name="px" value=-2 integer name[180,182] value[178,180]
      value[9]: Whitespace[182,183] value=" "
  rules[5]: AtRule[186,200] name="future" name[187,193]
    prelude[0]: Whitespace[193,194] value=" "
    prelude[1]: SimpleBlock[194,200] value="("
      value[0]: Whitespace[195,196] value=" "
      value[1]: Number[196,198] value=0.5 value[196,198]
      value[2]: Whitespace[198,199] value=" "
  rules[6]: AtRule[202,248] name="future" name[203,209]
    prelude[0]: Whitespace[209,210] value=" "
    prelude[1]: Function[210,248] name="options" name[210,217]
      value[0]: Whitespace[218,219] value=" "
      value[1]: Whitespace[229,230] value=" "
      value[2]: String[230,235] value="one" value[231,234]
      value[3]: Whitespace[235,236] value=" "
      value[4]: Whitespace[246,247] value=" "
  rules[7]: AtRule[250,289] name="future" name[251,257]
    prelude[0]: Whitespace[257,258] value=" "
    prelude[1]: SimpleBlock[258,289] value="("
      value[0]: Whitespace[259,260] value=" "
      value[1]: Whitespace[270,271] value=" "
      value[2]: String[271,276] value="one" value[272,275]
      value[3]: Whitespace[276,277] value=" "
      value[4]: Whitespace[287,288] value=" "
  rules[8]: AtRule[291,346] name="future" name[292,298]
    prelude[0]: Whitespace[298,299] value=" "
    prelude[1]: Function[299,346] name="outer" name[299,304]
      value[0]: Whitespace[305,306] value=" "
      value[1]: Function[306,324] name="url" name[306,309]
        value: String[310,323] value="a,b (c).png" value[311,322]
      value[2]: Comma[324,325] value=","
      value[3]: Whitespace[325,326] value=" "
      value[4]: Function[326,344] name="inner" name[326,331]
        value[0]: Whitespace[332,333] value=" "
        value[1]: String[333,338] value="a:b" value[334,337]
        value[2]: Ident[338,342] value="word"
        value[3]: Whitespace[342,343] value=" "
      value[5]: Whitespace[344,345] value=" "
  rules[9]: AtRule[348,370] name="future" name[349,355]
    prelude[0]: Whitespace[355,356] value=" "
    prelude[1]: SimpleBlock[356,360] value="("
      value: Whitespace[357,359] value="  "
    prelude[2]: Whitespace[360,361] value=" "
    prelude[3]: Function[361,370] name="empty" name[361,366]
      value: Whitespace[367,369] value="  "
  rules[10]: AtRule[372,408] name="future" name[373,379]
    prelude[0]: Whitespace[379,380] value=" "
    prelude[1]: Function[380,408] name="var" name[380,383]
      value[0]: Whitespace[384,385] value=" "
      value[1]: Ident[385,390] value="--raw"
      value[2]: Whitespace[390,391] value=" "
      value[3]: Comma[391,392] value=","
      value[4]: Whitespace[392,393] value=" "
      value[5]: SimpleBlock[393,406] value="("
        value[0]: Whitespace[394,395] value=" "
        value[1]: String[395,400] value="one" value[396,399]
        value[2]: Ident[400,404] value="word"
        value[3]: Whitespace[404,405] value=" "
      value[6]: Whitespace[406,407] value=" "
  rules[11]: AtRule[410,441] name="future" name[411,417]
    prelude[0]: Whitespace[417,418] value=" "
    prelude[1]: Function[418,441] name="--future" name[418,426]
      value[0]: Whitespace[427,429] value="  "
      value[1]: Ident[429,434] value="alpha"
      value[2]: Comma[434,435] value=","
      value[3]: Ident[435,439] value="beta"
      value[4]: Whitespace[439,440] value=" "
  rules[12]: AtRule[443,486] name="future" name[444,450] block[472,486]
    prelude[0]: Whitespace[450,451] value=" "
    prelude[1]: Function[451,471] name="pair" name[451,455]
      value[0]: Whitespace[456,458] value="  "
      value[1]: Ident[458,463] value="alpha"
      value[2]: Comma[463,464] value=","
      value[3]: Ident[464,468] value="beta"
      value[4]: Whitespace[468,470] value="  "
    prelude[2]: Whitespace[471,472] value=" "
    declarations: Declaration[474,483] name="color" name[474,479] value[480,483]
      value: Ident[480,483] value="red"
  rules[13]: AtRule[487,508] name="future" name[488,494]
    prelude[0]: Whitespace[494,495] value=" "
    prelude[1]: SimpleBlock[495,508] value="("
      value[0]: Whitespace[496,497] value=" "
      value[1]: String[497,500] value="x" value[498,499]
      value[2]: Whitespace[500,501] value=" "
```

## prints {"mode":"beautify"}: code

```
@future (alpha, beta);
@future options(alpha, beta);
@future option(count:2), mode:dark;
@future outer(inner("one" two), (alpha, beta));
@future options(0.5, +20px, -2px);
@future (.5);
@future options(/* lead */ "one" /* tail */);
@future (/* lead */ "one" /* tail */);
@future outer(url("a,b (c).png"), inner("a:b" word));
@future () empty();
@future var(--raw, ("one" word));
@future --future(alpha, beta);
@future pair(alpha, beta) {
  color: red;
}
@future ("x" /* raw)*/);

```

## prints {"mode":"minify"}: code

```
@future (alpha,beta);@future options(alpha,beta);@future option(count:2),mode:dark;@future outer(inner("one"two),(alpha,beta));@future options(.5,+20px,-2px);@future (.5);@future options("one");@future ("one");@future outer(url("a,b (c).png"),inner("a:b"word));@future () empty();@future var(--raw,("one"word));@future --future(alpha,beta);@future pair(alpha,beta){color:red}@future ("x");
```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
@future (alpha, beta);
@future options(alpha, beta);
@future option(count:2), mode:dark;
@future outer(
    inner("one" two), (alpha, beta)
  );
@future options(0.5, +20px, -2px);
@future (.5);
@future options(
    /* lead */ "one" /* tail */
  );
@future (/* lead */ "one" /* tail */);
@future outer(
    url("a,b (c).png"),
    inner("a:b" word)
  );
@future () empty();
@future var(--raw, ("one" word));
@future --future(alpha, beta);
@future pair(alpha, beta) {
  color: red;
}
@future ("x" /* raw)*/);

```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
@future (alpha, beta);
@future options(alpha, beta);
@future option(count:2), mode:dark;
@future outer(
        inner("one" two), (alpha, beta)
    );
@future options(0.5, +20px, -2px);
@future (.5);
@future options(
        /* lead */ "one" /* tail */
    );
@future (/* lead */ "one" /* tail */);
@future outer(
        url("a,b (c).png"),
        inner("a:b" word)
    );
@future () empty();
@future var(--raw, ("one" word));
@future --future(alpha, beta);
@future pair(alpha, beta) {
    color: red;
}
@future ("x" /* raw)*/);

```

## prints {"mode":"minify","source":"input.css"}: code

```
@future (alpha,beta);@future options(alpha,beta);@future option(count:2),mode:dark;@future outer(inner("one"two),(alpha,beta));@future options(.5,+20px,-2px);@future (.5);@future options("one");@future ("one");@future outer(url("a,b (c).png"),inner("a:b"word));@future () empty();@future var(--raw,("one"word));@future --future(alpha,beta);@future pair(alpha,beta){color:red}@future ("x");
```

## prints {"mode":"copy"}: code

```
@future (  alpha,beta  );
@future options(  alpha,beta  );
@future option( count:2 ),mode:dark;
@future outer( inner( 'one'two ) , ( alpha,beta ) );
@future options( .5 , +20px, -2px );
@future ( .5 );
@future options( /* lead */ 'one' /* tail */ );
@future ( /* lead */ 'one' /* tail */ );
@future outer( url('a,b (c).png'), inner( "a:b"word ) );
@future (  ) empty(  );
@future var( --raw , ( 'one'word ) );
@future --future(  alpha,beta );
@future pair(  alpha,beta  ) { color:red; }
@future ( 'x' /* raw)
```

## parses: errors

```
error[508,508]:eof-in-comment
```

## prints {"mode":"beautify","transforms":{"comments":false},"source":"input.css"}: code

```
@future (alpha, beta);
@future options(alpha, beta);
@future option(count:2), mode:dark;
@future outer(inner("one" two), (alpha, beta));
@future options(0.5, +20px, -2px);
@future (.5);
@future options("one");
@future ("one");
@future outer(url("a,b (c).png"), inner("a:b" word));
@future () empty();
@future var(--raw, ("one" word));
@future --future(alpha, beta);
@future pair(alpha, beta) {
  color: red;
}
@future ("x");

```

## prints {"mode":"beautify","transforms":{"normalizeQuotes":false},"source":"input.css"}: code

```
@future (alpha, beta);
@future options(alpha, beta);
@future option(count:2), mode:dark;
@future outer(inner('one' two), (alpha, beta));
@future options(0.5, +20px, -2px);
@future (.5);
@future options(/* lead */ 'one' /* tail */);
@future (/* lead */ 'one' /* tail */);
@future outer(url('a,b (c).png'), inner("a:b" word));
@future () empty();
@future var(--raw, ('one' word));
@future --future(alpha, beta);
@future pair(alpha, beta) {
  color: red;
}
@future ('x' /* raw)*/);

```
