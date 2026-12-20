## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] ident[8,13] string[13,18|14,17] semicolon[18,19] whitespace[19,20] at-keyword[20,27|21,27] whitespace[27,28] string[28,33|29,32] ident[33,38] semicolon[38,39] whitespace[39,40] at-keyword[40,47|41,47] whitespace[47,48] string[48,53|49,52] string[53,58|54,57] semicolon[58,59] whitespace[59,60] at-keyword[60,67|61,67] whitespace[67,68] number[68,69]integer string[69,74|70,73] dimension[74,77|74,75|75,77]integer string[77,82|78,81] hash[82,86|83,86]# semicolon[86,87] whitespace[87,88] at-keyword[88,95|89,95] whitespace[95,96] string[96,101|97,100] number[101,103]integer comma[103,104] ident[104,108] colon[108,109] string[109,115|110,114] comma[115,116] function[116,123|116,122] ident[123,128] colon[128,129] string[129,134|130,133] right-parenthesis[134,135] semicolon[135,136] whitespace[136,137] at-keyword[137,144|138,144] whitespace[144,145] function[145,153|145,152] string[153,158|154,157] string[158,163|159,162] comma[163,164] ident[164,169] string[169,176|170,175] number[176,177]integer right-parenthesis[177,178] semicolon[178,179] whitespace[179,180] at-keyword[180,187|181,187] whitespace[187,188] left-parenthesis[188,189] string[189,194|190,193] ident[194,199] comma[199,200] ident[200,204] string[204,209|205,208] right-parenthesis[209,210] semicolon[210,211] whitespace[211,212] at-keyword[212,219|213,219] whitespace[219,220] string[220,226|221,225] function[226,229|226,228] string[229,237|230,236] right-parenthesis[237,238] string[238,245|239,244] semicolon[245,246] whitespace[246,247] at-keyword[247,254|248,254] whitespace[254,255] string[255,272|256,271] string[272,278|273,277] semicolon[278,279] whitespace[279,280] at-keyword[280,287|281,287] whitespace[287,288] comment[288,300|290,298|288,290]/* string[300,305|301,304] comment[305,316|307,314|305,307]/* ident[316,321] comma[321,322] ident[322,327] comment[327,339|329,337|327,329]/* string[339,344|340,343] comment[344,355|346,353|344,346]/* semicolon[355,356] whitespace[356,357] at-keyword[357,364|358,364] whitespace[364,365] string[365,378|366,377] comma[378,379] string[379,386|380,385] comma[386,387] string[387,393|388,392] comma[393,394] string[394,401|395,400] semicolon[401,402] whitespace[402,403] at-keyword[403,410|404,410] whitespace[410,411] function[411,415|411,414] string[415,447|416,446] right-parenthesis[447,448] string[448,455|449,454] semicolon[455,456] whitespace[456,457] at-keyword[457,464|458,464] whitespace[464,465] left-square-bracket[465,466] ident[466,471] string[471,476|472,475] right-square-bracket[476,477] string[477,482|478,481] semicolon[482,483] whitespace[483,484] at-keyword[484,491|485,491] whitespace[491,492] function[492,496|492,495] ident[496,502] comma[502,503] string[503,508|504,507] string[508,513|509,512] right-parenthesis[513,514] semicolon[514,515] whitespace[515,516] at-keyword[516,523|517,523] whitespace[523,524] function[524,533|524,532] whitespace[533,534] string[534,539|535,538] string[539,544|540,543] whitespace[544,545] right-parenthesis[545,546] semicolon[546,547] whitespace[547,548] at-keyword[548,555|549,555] whitespace[555,556] string[556,561|557,560] ident[561,566] whitespace[566,567] left-curly-bracket[567,568] whitespace[568,569] ident[569,576] colon[576,577] string[577,582|578,581] semicolon[582,583] whitespace[583,584] ident[584,589] colon[589,590] string[590,596|591,595] semicolon[596,597] whitespace[597,598] delim[598,599] ident[599,603] whitespace[603,604] left-curly-bracket[604,605] whitespace[605,606] ident[606,612] colon[612,613] string[613,620|614,619] string[620,626|621,625] semicolon[626,627] whitespace[627,628] right-curly-bracket[628,629] whitespace[629,630] right-curly-bracket[630,631] whitespace[631,632] end=632
```

## parses: tree

```
Stylesheet[0,632]
  rules[0]: AtRule[0,18] name="future" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Ident[8,13] value="alpha"
    prelude[2]: String[13,18] value="one" value[14,17]
  rules[1]: AtRule[20,38] name="future" name[21,27]
    prelude[0]: Whitespace[27,28] value=" "
    prelude[1]: String[28,33] value="one" value[29,32]
    prelude[2]: Ident[33,38] value="alpha"
  rules[2]: AtRule[40,58] name="future" name[41,47]
    prelude[0]: Whitespace[47,48] value=" "
    prelude[1]: String[48,53] value="one" value[49,52]
    prelude[2]: String[53,58] value="two" value[54,57]
  rules[3]: AtRule[60,86] name="future" name[61,67]
    prelude[0]: Whitespace[67,68] value=" "
    prelude[1]: Number[68,69] value=1 integer value[68,69]
    prelude[2]: String[69,74] value="one" value[70,73]
    prelude[3]: Dimension[74,77] name="px" value=2 integer name[75,77] value[74,75]
    prelude[4]: String[77,82] value="two" value[78,81]
    prelude[5]: Hash[82,86] value="f00" id name[83,86]
  rules[4]: AtRule[88,135] name="future" name[89,95]
    prelude[0]: Whitespace[95,96] value=" "
    prelude[1]: String[96,101] value="one" value[97,100]
    prelude[2]: Number[101,103] value=1 integer value[101,103]
    prelude[3]: Comma[103,104] value=","
    prelude[4]: Ident[104,108] value="mode"
    prelude[5]: Colon[108,109] value=":"
    prelude[6]: String[109,115] value="dark" value[110,114]
    prelude[7]: Comma[115,116] value=","
    prelude[8]: Function[116,135] name="option" name[116,122]
      value[0]: Ident[123,128] value="count"
      value[1]: Colon[128,129] value=":"
      value[2]: String[129,134] value="two" value[130,133]
  rules[5]: AtRule[137,178] name="future" name[138,144]
    prelude[0]: Whitespace[144,145] value=" "
    prelude[1]: Function[145,178] name="options" name[145,152]
      value[0]: String[153,158] value="one" value[154,157]
      value[1]: String[158,163] value="two" value[159,162]
      value[2]: Comma[163,164] value=","
      value[3]: Ident[164,169] value="alpha"
      value[4]: String[169,176] value="right" value[170,175]
      value[5]: Number[176,177] value=3 integer value[176,177]
  rules[6]: AtRule[180,210] name="future" name[181,187]
    prelude[0]: Whitespace[187,188] value=" "
    prelude[1]: SimpleBlock[188,210] value="("
      value[0]: String[189,194] value="one" value[190,193]
      value[1]: Ident[194,199] value="alpha"
      value[2]: Comma[199,200] value=","
      value[3]: Ident[200,204] value="beta"
      value[4]: String[204,209] value="two" value[205,208]
  rules[7]: AtRule[212,245] name="future" name[213,219]
    prelude[0]: Whitespace[219,220] value=" "
    prelude[1]: String[220,226] value="left" value[221,225]
    prelude[2]: Function[226,238] name="fn" name[226,228]
      value: String[229,237] value="inside" value[230,236]
    prelude[3]: String[238,245] value="right" value[239,244]
  rules[8]: AtRule[247,278] name="future" name[248,254]
    prelude[0]: Whitespace[254,255] value=" "
    prelude[1]: String[255,272] value="a:b,c/* text */" value[256,271]
    prelude[2]: String[272,278] value="d  e" value[273,277]
  rules[9]: AtRule[280,355] name="future" name[281,287]
    prelude[0]: Whitespace[287,288] value=" "
    prelude[1]: String[300,305] value="one" value[301,304]
    prelude[2]: Ident[316,321] value="alpha"
    prelude[3]: Comma[321,322] value=","
    prelude[4]: Ident[322,327] value="alpha"
    prelude[5]: String[339,344] value="two" value[340,343]
  rules[10]: AtRule[357,401] name="future" name[358,364]
    prelude[0]: Whitespace[364,365] value=" "
    prelude[1]: String[365,378] value="say \"hello\"" value[366,377]
    prelude[2]: Comma[378,379] value=","
    prelude[3]: String[379,386] value="don't" value[380,385]
    prelude[4]: Comma[386,387] value=","
    prelude[5]: String[387,393] value="a\\b" value[388,392]
    prelude[6]: Comma[393,394] value=","
    prelude[7]: String[394,401] value="ab" value[395,400]
  rules[11]: AtRule[403,455] name="future" name[404,410]
    prelude[0]: Whitespace[410,411] value=" "
    prelude[1]: Function[411,448] name="url" name[411,414]
      value: String[415,447] value="https://example.test/a,b?q=x:y" value[416,446]
    prelude[2]: String[448,455] value="label" value[449,454]
  rules[12]: AtRule[457,482] name="future" name[458,464]
    prelude[0]: Whitespace[464,465] value=" "
    prelude[1]: SimpleBlock[465,477] value="["
      value[0]: Ident[466,471] value="alpha"
      value[1]: String[471,476] value="one" value[472,475]
    prelude[2]: String[477,482] value="two" value[478,481]
  rules[13]: AtRule[484,514] name="future" name[485,491]
    prelude[0]: Whitespace[491,492] value=" "
    prelude[1]: Function[492,514] name="var" name[492,495]
      value[0]: Ident[496,502] value="--name"
      value[1]: Comma[502,503] value=","
      value[2]: String[503,508] value="one" value[504,507]
      value[3]: String[508,513] value="two" value[509,512]
  rules[14]: AtRule[516,546] name="future" name[517,523]
    prelude[0]: Whitespace[523,524] value=" "
    prelude[1]: Function[524,546] name="--future" name[524,532]
      value[0]: Whitespace[533,534] value=" "
      value[1]: String[534,539] value="one" value[535,538]
      value[2]: String[539,544] value="two" value[540,543]
      value[3]: Whitespace[544,545] value=" "
  rules[15]: AtRule[548,631] name="future" name[549,555] block[567,631]
    prelude[0]: Whitespace[555,556] value=" "
    prelude[1]: String[556,561] value="one" value[557,560]
    prelude[2]: Ident[561,566] value="alpha"
    prelude[3]: Whitespace[566,567] value=" "
    declarations[0]: Declaration[569,582] name="content" name[569,576] value[577,582]
      value: String[577,582] value="two" value[578,581]
    declarations[1]: Declaration[584,596] name="--raw" name[584,589] value[590,596]
      value: String[590,596] value="keep" value[591,595]
    rules: QualifiedRule[598,629] block[604,629]
      prelude[0]: Delim[598,599] value="."
      prelude[1]: Ident[599,603] value="item"
      prelude[2]: Whitespace[603,604] value=" "
      declarations: Declaration[606,626] name="quotes" name[606,612] value[613,626]
        value[0]: String[613,620] value="three" value[614,619]
        value[1]: String[620,626] value="four" value[621,625]
```

## prints {"mode":"beautify"}: code

```
@future alpha "one";
@future "one" alpha;
@future "one" "two";
@future 1 "one" 2px "two" #f00;
@future "one" +1, mode: "dark", option(count: "two");
@future options("one" "two", alpha "right" 3);
@future ("one" alpha, beta "two");
@future "left" fn("inside") "right";
@future "a:b,c/* text */" "d  e";
@future /* before */ "one" /* after */alpha, alpha/* before */ "two" /* after */;
@future 'say "hello"', "don't", "a\\b", "\61 b";
@future url("https://example.test/a,b?q=x:y") "label";
@future [alpha "one"] "two";
@future var(--name, "one" "two");
@future --future("one" "two");
@future "one" alpha {
  content: "two";
  --raw: 'keep';
  .item {
    quotes: "three" "four";
  }
}

```

## prints {"mode":"minify"}: code

```
@future alpha"one";@future "one"alpha;@future "one""two";@future 1"one"2px"two"#f00;@future "one"+1,mode:"dark",option(count:"two");@future options("one""two",alpha"right"3);@future ("one"alpha,beta"two");@future "left"fn("inside")"right";@future "a:b,c/* text */""d  e";@future "one"alpha,alpha"two";@future 'say "hello"',"don't","a\\b","\61 b";@future url(https://example.test/a,b?q=x:y)"label";@future [alpha"one"]"two";@future var(--name,"one""two");@future --future("one""two");@future "one"alpha{content:"two";--raw:'keep';.item{quotes:"three""four"}}
```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
@future alpha "one";
@future "one" alpha;
@future "one" "two";
@future 1 "one" 2px "two" #f00;
@future "one" +1, mode: "dark",
  option(count: "two");
@future options(
    "one" "two", alpha "right" 3
  );
@future ("one" alpha, beta "two");
@future "left" fn("inside") "right";
@future "a:b,c/* text */" "d  e";
@future /* before */ "one" /* after */alpha, alpha/* before */ "two" /* after */;
@future 'say "hello"', "don't", "a\\b",
  "\61 b";
@future url("https://example.test/a,b?q=x:y")
  "label";
@future [alpha "one"] "two";
@future var(--name, "one" "two");
@future --future("one" "two");
@future "one" alpha {
  content: "two";
  --raw: 'keep';
  .item {
    quotes: "three" "four";
  }
}

```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
@future alpha "one";
@future "one" alpha;
@future "one" "two";
@future 1 "one" 2px "two" #f00;
@future "one" +1, mode: "dark",
    option(count: "two");
@future options(
        "one" "two", alpha "right" 3
    );
@future ("one" alpha, beta "two");
@future "left" fn("inside") "right";
@future "a:b,c/* text */" "d  e";
@future /* before */ "one" /* after */alpha, alpha/* before */ "two" /* after */;
@future 'say "hello"', "don't", "a\\b",
    "\61 b";
@future url("https://example.test/a,b?q=x:y")
    "label";
@future [alpha "one"] "two";
@future var(--name, "one" "two");
@future --future("one" "two");
@future "one" alpha {
    content: "two";
    --raw: 'keep';
    .item {
        quotes: "three" "four";
    }
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
@future alpha"one";@future "one"alpha;@future "one""two";@future 1"one"2px"two"#f00;@future "one"+1,mode:"dark",option(count:"two");@future options("one""two",alpha"right"3);@future ("one"alpha,beta"two");@future "left"fn("inside")"right";@future "a:b,c/* text */""d  e";@future "one"alpha,alpha"two";@future 'say "hello"',"don't","a\\b","\61 b";@future url(https://example.test/a,b?q=x:y)"label";@future [alpha"one"]"two";@future var(--name,"one""two");@future --future("one""two");@future "one"alpha{content:"two";--raw:'keep';.item{quotes:"three""four"}}
```

## prints {"mode":"copy"}: code

```
@future alpha'one';
@future 'one'alpha;
@future "one"'two';
@future 1'one'2px'two'#f00;
@future "one"+1,mode:'dark',option(count:'two');
@future options('one'"two",alpha'right'3);
@future ('one'alpha,beta'two');
@future 'left'fn('inside')'right';
@future 'a:b,c/* text */'"d  e";
@future /* before */'one'/* after */alpha,alpha/* before */'two'/* after */;
@future 'say "hello"',"don't",'a\\b','\61 b';
@future url('https://example.test/a,b?q=x:y')'label';
@future [alpha'one']'two';
@future var(--name,'one''two');
@future --future( 'one''two' );
@future 'one'alpha { content:'two'; --raw:'keep'; .item { quotes:'three'"four"; } }

```

## prints {"mode":"beautify","transforms":{"normalizeQuotes":false},"source":"input.css"}: code

```
@future alpha 'one';
@future 'one' alpha;
@future "one" 'two';
@future 1 'one' 2px 'two' #f00;
@future "one" +1, mode: 'dark', option(count: 'two');
@future options('one' "two", alpha 'right' 3);
@future ('one' alpha, beta 'two');
@future 'left' fn('inside') 'right';
@future 'a:b,c/* text */' "d  e";
@future /* before */ 'one' /* after */alpha, alpha/* before */ 'two' /* after */;
@future 'say "hello"', "don't", 'a\\b', '\61 b';
@future url('https://example.test/a,b?q=x:y') 'label';
@future [alpha 'one'] 'two';
@future var(--name, 'one' 'two');
@future --future('one' 'two');
@future 'one' alpha {
  content: "two";
  --raw: 'keep';
  .item {
    quotes: "three" "four";
  }
}

```

## prints {"mode":"beautify","transforms":{"comments":false},"source":"input.css"}: code

```
@future alpha "one";
@future "one" alpha;
@future "one" "two";
@future 1 "one" 2px "two" #f00;
@future "one" +1, mode: "dark", option(count: "two");
@future options("one" "two", alpha "right" 3);
@future ("one" alpha, beta "two");
@future "left" fn("inside") "right";
@future "a:b,c/* text */" "d  e";
@future "one" alpha, alpha "two";
@future 'say "hello"', "don't", "a\\b", "\61 b";
@future url("https://example.test/a,b?q=x:y") "label";
@future [alpha "one"] "two";
@future var(--name, "one" "two");
@future --future("one" "two");
@future "one" alpha {
  content: "two";
  --raw: 'keep';
  .item {
    quotes: "three" "four";
  }
}

```
