## tokenizes: tokens

```
at-keyword[0,7|1,7] semicolon[7,8] whitespace[8,9] at-keyword[9,16|10,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] whitespace[19,20] at-keyword[20,27|21,27] whitespace[27,28] ident[28,33] comma[33,34] ident[34,38] semicolon[38,39] whitespace[39,40] at-keyword[40,47|41,47] whitespace[47,48] ident[48,53] comma[53,54] ident[54,58] whitespace[58,59] left-curly-bracket[59,60] whitespace[60,61] ident[61,66] colon[66,67] ident[67,70] semicolon[70,71] whitespace[71,72] right-curly-bracket[72,73] whitespace[73,74] at-keyword[74,81|75,81] whitespace[81,82] ident[82,114] comma[114,115] ident[115,148] comma[148,149] ident[149,181] semicolon[181,182] whitespace[182,183] at-keyword[183,190|184,190] whitespace[190,191] ident[191,223] comma[223,224] ident[224,257] whitespace[257,258] left-curly-bracket[258,259] whitespace[259,260] ident[260,265] colon[265,266] ident[266,269] semicolon[269,270] whitespace[270,271] delim[271,272] ident[272,276] whitespace[276,277] left-curly-bracket[277,278] whitespace[278,279] ident[279,285] colon[285,286] number[286,287]integer semicolon[287,288] whitespace[288,289] right-curly-bracket[289,290] whitespace[290,291] ident[291,296] colon[296,297] string[297,303|298,302] semicolon[303,304] whitespace[304,305] right-curly-bracket[305,306] whitespace[306,307] at-keyword[307,314|308,314] whitespace[314,315] ident[315,319] colon[319,320] ident[320,324] comma[324,325] function[325,332|325,331] ident[332,337] colon[337,338] number[338,339]integer right-parenthesis[339,340] semicolon[340,341] whitespace[341,342] at-keyword[342,349|343,349] whitespace[349,350] delim[350,351] ident[351,355] colon[355,356] ident[356,361] comma[361,362] delim[362,363] ident[363,368] colon[368,369] ident[369,374] semicolon[374,375] whitespace[375,376] at-keyword[376,383|377,383] whitespace[383,384] left-square-bracket[384,385] ident[385,388] comma[388,389] ident[389,392] right-square-bracket[392,393] comma[393,394] left-parenthesis[394,395] ident[395,400] comma[400,401] ident[401,405] right-parenthesis[405,406] semicolon[406,407] whitespace[407,408] at-keyword[408,415|409,415] whitespace[415,416] comma[416,417] ident[417,422] comma[422,423] comma[423,424] ident[424,428] comma[428,429] semicolon[429,430] whitespace[430,431] at-keyword[431,438|432,438] whitespace[438,439] ident[439,444] comma[444,445] ident[445,449] whitespace[449,450] left-curly-bracket[450,451] whitespace[451,452] at-keyword[452,457|453,457] whitespace[457,458] ident[458,461] comma[461,462] ident[462,465] semicolon[465,466] whitespace[466,467] ident[467,472] colon[472,473] ident[473,477] semicolon[477,478] whitespace[478,479] at-keyword[479,484|480,484] whitespace[484,485] ident[485,490] comma[490,491] ident[491,495] whitespace[495,496] left-curly-bracket[496,497] whitespace[497,498] ident[498,505] colon[505,506] number[506,507]integer semicolon[507,508] whitespace[508,509] right-curly-bracket[509,510] whitespace[510,511] right-curly-bracket[511,512] whitespace[512,513] end=513
```

## parses: tree

```
Stylesheet[0,513]
  rules[0]: AtRule[0,7] name="future" name[1,7]
  rules[1]: AtRule[9,19] name="future" name[10,16] block[17,19]
    prelude: Whitespace[16,17] value=" "
  rules[2]: AtRule[20,38] name="future" name[21,27]
    prelude[0]: Whitespace[27,28] value=" "
    prelude[1]: Ident[28,33] value="alpha"
    prelude[2]: Comma[33,34] value=","
    prelude[3]: Ident[34,38] value="beta"
  rules[3]: AtRule[40,73] name="future" name[41,47] block[59,73]
    prelude[0]: Whitespace[47,48] value=" "
    prelude[1]: Ident[48,53] value="alpha"
    prelude[2]: Comma[53,54] value=","
    prelude[3]: Ident[54,58] value="beta"
    prelude[4]: Whitespace[58,59] value=" "
    declarations: Declaration[61,70] name="color" name[61,66] value[67,70]
      value: Ident[67,70] value="red"
  rules[4]: AtRule[74,181] name="future" name[75,81]
    prelude[0]: Whitespace[81,82] value=" "
    prelude[1]: Ident[82,114] value="first-parameter-with-a-long-name"
    prelude[2]: Comma[114,115] value=","
    prelude[3]: Ident[115,148] value="second-parameter-with-a-long-name"
    prelude[4]: Comma[148,149] value=","
    prelude[5]: Ident[149,181] value="third-parameter-with-a-long-name"
  rules[5]: AtRule[183,306] name="future" name[184,190] block[258,306]
    prelude[0]: Whitespace[190,191] value=" "
    prelude[1]: Ident[191,223] value="first-parameter-with-a-long-name"
    prelude[2]: Comma[223,224] value=","
    prelude[3]: Ident[224,257] value="second-parameter-with-a-long-name"
    prelude[4]: Whitespace[257,258] value=" "
    declarations[0]: Declaration[260,269] name="color" name[260,265] value[266,269]
      value: Ident[266,269] value="red"
    declarations[1]: Declaration[291,303] name="--raw" name[291,296] value[297,303]
      value: String[297,303] value="keep" value[298,302]
    rules: QualifiedRule[271,290] block[277,290]
      prelude[0]: Delim[271,272] value="."
      prelude[1]: Ident[272,276] value="item"
      prelude[2]: Whitespace[276,277] value=" "
      declarations: Declaration[279,287] name="margin" name[279,285] value[286,287]
        value: Number[286,287] value=0 integer value[286,287]
  rules[6]: AtRule[307,340] name="future" name[308,314]
    prelude[0]: Whitespace[314,315] value=" "
    prelude[1]: Ident[315,319] value="mode"
    prelude[2]: Colon[319,320] value=":"
    prelude[3]: Ident[320,324] value="dark"
    prelude[4]: Comma[324,325] value=","
    prelude[5]: Function[325,340] name="option" name[325,331]
      value[0]: Ident[332,337] value="count"
      value[1]: Colon[337,338] value=":"
      value[2]: Number[338,339] value=2 integer value[338,339]
  rules[7]: AtRule[342,374] name="future" name[343,349]
    prelude[0]: Whitespace[349,350] value=" "
    prelude[1]: Delim[350,351] value="."
    prelude[2]: Ident[351,355] value="item"
    prelude[3]: Colon[355,356] value=":"
    prelude[4]: Ident[356,361] value="hover"
    prelude[5]: Comma[361,362] value=","
    prelude[6]: Delim[362,363] value="."
    prelude[7]: Ident[363,368] value="other"
    prelude[8]: Colon[368,369] value=":"
    prelude[9]: Ident[369,374] value="focus"
  rules[8]: AtRule[376,406] name="future" name[377,383]
    prelude[0]: Whitespace[383,384] value=" "
    prelude[1]: SimpleBlock[384,393] value="["
      value[0]: Ident[385,388] value="one"
      value[1]: Comma[388,389] value=","
      value[2]: Ident[389,392] value="two"
    prelude[2]: Comma[393,394] value=","
    prelude[3]: SimpleBlock[394,406] value="("
      value[0]: Ident[395,400] value="three"
      value[1]: Comma[400,401] value=","
      value[2]: Ident[401,405] value="four"
  rules[9]: AtRule[408,429] name="future" name[409,415]
    prelude[0]: Whitespace[415,416] value=" "
    prelude[1]: Comma[416,417] value=","
    prelude[2]: Ident[417,422] value="alpha"
    prelude[3]: Comma[422,423] value=","
    prelude[4]: Comma[423,424] value=","
    prelude[5]: Ident[424,428] value="beta"
    prelude[6]: Comma[428,429] value=","
  rules[10]: AtRule[431,512] name="future" name[432,438] block[450,512]
    prelude[0]: Whitespace[438,439] value=" "
    prelude[1]: Ident[439,444] value="alpha"
    prelude[2]: Comma[444,445] value=","
    prelude[3]: Ident[445,449] value="beta"
    prelude[4]: Whitespace[449,450] value=" "
    rules[0]: AtRule[452,465] name="next" name[453,457]
      prelude[0]: Whitespace[457,458] value=" "
      prelude[1]: Ident[458,461] value="one"
      prelude[2]: Comma[461,462] value=","
      prelude[3]: Ident[462,465] value="two"
    rules[1]: AtRule[479,510] name="next" name[480,484] block[496,510]
      prelude[0]: Whitespace[484,485] value=" "
      prelude[1]: Ident[485,490] value="three"
      prelude[2]: Comma[490,491] value=","
      prelude[3]: Ident[491,495] value="four"
      prelude[4]: Whitespace[495,496] value=" "
      declarations: Declaration[498,507] name="padding" name[498,505] value[506,507]
        value: Number[506,507] value=0 integer value[506,507]
    declarations: Declaration[467,477] name="color" name[467,472] value[473,477]
      value: Ident[473,477] value="blue"
```

## prints {"mode":"beautify"}: code

```
@future;
@future {
}
@future alpha, beta;
@future alpha, beta {
  color: red;
}
@future first-parameter-with-a-long-name, second-parameter-with-a-long-name,
  third-parameter-with-a-long-name;
@future first-parameter-with-a-long-name, second-parameter-with-a-long-name {
  color: red;
  .item {
    margin: 0;
  }
  --raw: 'keep';
}
@future mode:dark, option(count:2);
@future .item:hover, .other:focus;
@future [one, two], (three, four);
@future , alpha,, beta,;
@future alpha, beta {
  @next one, two;
  color: blue;
  @next three, four {
    padding: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@future;@future{}@future alpha,beta;@future alpha,beta{color:red}@future first-parameter-with-a-long-name,second-parameter-with-a-long-name,third-parameter-with-a-long-name;@future first-parameter-with-a-long-name,second-parameter-with-a-long-name{color:red;.item{margin:0}--raw:'keep'}@future mode:dark,option(count:2);@future .item:hover,.other:focus;@future [one,two],(three,four);@future,alpha,,beta,;@future alpha,beta{@next one,two;color:blue;@next three,four{padding:0}}
```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
@future;
@future {
}
@future alpha, beta;
@future alpha, beta {
    color: red;
}
@future first-parameter-with-a-long-name,
    second-parameter-with-a-long-name,
    third-parameter-with-a-long-name;
@future first-parameter-with-a-long-name,
    second-parameter-with-a-long-name {
    color: red;
    .item {
        margin: 0;
    }
    --raw: 'keep';
}
@future mode:dark, option(count:2);
@future .item:hover, .other:focus;
@future [one, two], (three, four);
@future , alpha,, beta,;
@future alpha, beta {
    @next one, two;
    color: blue;
    @next three, four {
        padding: 0;
    }
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
@future;@future{}@future alpha,beta;@future alpha,beta{color:red}@future first-parameter-with-a-long-name,second-parameter-with-a-long-name,third-parameter-with-a-long-name;@future first-parameter-with-a-long-name,second-parameter-with-a-long-name{color:red;.item{margin:0}--raw:'keep'}@future mode:dark,option(count:2);@future .item:hover,.other:focus;@future [one,two],(three,four);@future,alpha,,beta,;@future alpha,beta{@next one,two;color:blue;@next three,four{padding:0}}
```

## prints {"mode":"copy"}: code

```
@future;
@future {}
@future alpha,beta;
@future alpha,beta { color:red; }
@future first-parameter-with-a-long-name,second-parameter-with-a-long-name,third-parameter-with-a-long-name;
@future first-parameter-with-a-long-name,second-parameter-with-a-long-name { color:red; .item { margin:0; } --raw:'keep'; }
@future mode:dark,option(count:2);
@future .item:hover,.other:focus;
@future [one,two],(three,four);
@future ,alpha,,beta,;
@future alpha,beta { @next one,two; color:blue; @next three,four { padding:0; } }

```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
@future;
@future {
}
@future alpha, beta;
@future alpha, beta {
  color: red;
}
@future first-parameter-with-a-long-name,
  second-parameter-with-a-long-name,
  third-parameter-with-a-long-name;
@future first-parameter-with-a-long-name,
  second-parameter-with-a-long-name {
  color: red;
  .item {
    margin: 0;
  }
  --raw: 'keep';
}
@future mode:dark, option(count:2);
@future .item:hover, .other:focus;
@future [one, two], (three, four);
@future , alpha,, beta,;
@future alpha, beta {
  @next one, two;
  color: blue;
  @next three, four {
    padding: 0;
  }
}

```

## prints {"mode":"beautify","printWidth":120,"source":"input.css"}: code

```
@future;
@future {
}
@future alpha, beta;
@future alpha, beta {
  color: red;
}
@future first-parameter-with-a-long-name, second-parameter-with-a-long-name, third-parameter-with-a-long-name;
@future first-parameter-with-a-long-name, second-parameter-with-a-long-name {
  color: red;
  .item {
    margin: 0;
  }
  --raw: 'keep';
}
@future mode:dark, option(count:2);
@future .item:hover, .other:focus;
@future [one, two], (three, four);
@future , alpha,, beta,;
@future alpha, beta {
  @next one, two;
  color: blue;
  @next three, four {
    padding: 0;
  }
}

```
