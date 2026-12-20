## tokenizes: tokens

```
comment[0,275|2,273|0,2]/* whitespace[275,277] comment[277,395|279,393|277,279]/* whitespace[395,396] at-keyword[396,405|397,405] whitespace[405,406] ident[406,411] semicolon[411,412] whitespace[412,413] delim[413,414] ident[414,417] whitespace[417,418] left-curly-bracket[418,419] whitespace[419,420] ident[420,425] colon[425,426] whitespace[426,427] ident[427,430] whitespace[430,431] right-curly-bracket[431,432] whitespace[432,433] at-keyword[433,442|434,442] whitespace[442,443] ident[443,448] semicolon[448,449] whitespace[449,451] comment[451,517|453,515|451,453]/* whitespace[517,518] at-keyword[518,531|519,531] whitespace[531,532] ident[532,535] whitespace[535,536] left-curly-bracket[536,537] whitespace[537,538] ident[538,542] whitespace[542,543] left-curly-bracket[543,544] whitespace[544,545] ident[545,552] colon[552,553] whitespace[553,554] number[554,555]integer whitespace[555,556] right-curly-bracket[556,557] whitespace[557,558] ident[558,560] whitespace[560,561] left-curly-bracket[561,562] whitespace[562,563] ident[563,570] colon[570,571] whitespace[571,572] number[572,573]integer whitespace[573,574] right-curly-bracket[574,575] whitespace[575,576] right-curly-bracket[576,577] whitespace[577,579] comment[579,635|581,633|579,581]/* whitespace[635,636] at-keyword[636,645|637,645] whitespace[645,646] left-parenthesis[646,647] ident[647,656] colon[656,657] whitespace[657,658] dimension[658,661|658,659|659,661]integer right-parenthesis[661,662] whitespace[662,663] left-curly-bracket[663,664] whitespace[664,665] delim[665,666] ident[666,669] whitespace[669,670] left-curly-bracket[670,671] whitespace[671,672] ident[672,677] colon[677,678] whitespace[678,679] ident[679,682] whitespace[682,683] right-curly-bracket[683,684] whitespace[684,685] right-curly-bracket[685,686] whitespace[686,688] comment[688,742|690,740|688,690]/* whitespace[742,743] delim[743,744] ident[744,747] whitespace[747,748] left-curly-bracket[748,749] whitespace[749,750] ident[750,755] colon[755,756] whitespace[756,757] ident[757,760] whitespace[760,761] right-curly-bracket[761,762] whitespace[762,763] at-keyword[763,775|764,775] whitespace[775,776] left-parenthesis[776,777] ident[777,782] colon[782,783] whitespace[783,784] ident[784,787] right-parenthesis[787,788] whitespace[788,789] left-curly-bracket[789,790] right-curly-bracket[790,791] whitespace[791,793] comment[793,869|795,867|793,795]/* whitespace[869,870] at-keyword[870,879|871,879] whitespace[879,880] left-curly-bracket[880,881] whitespace[881,882] delim[882,883] ident[883,886] whitespace[886,887] left-curly-bracket[887,888] whitespace[888,889] ident[889,894] colon[894,895] whitespace[895,896] ident[896,899] whitespace[899,900] right-curly-bracket[900,901] whitespace[901,902] right-curly-bracket[902,903] whitespace[903,904] at-keyword[904,913|905,913] whitespace[913,914] left-curly-bracket[914,915] whitespace[915,916] delim[916,917] ident[917,920] whitespace[920,921] left-curly-bracket[921,922] whitespace[922,923] ident[923,928] colon[928,929] whitespace[929,930] ident[930,934] whitespace[934,935] right-curly-bracket[935,936] whitespace[936,937] right-curly-bracket[937,938] whitespace[938,940] comment[940,984|942,982|940,942]/* whitespace[984,985] at-keyword[985,1001|986,1001] whitespace[1001,1002] left-parenthesis[1002,1003] ident[1003,1008] colon[1008,1009] whitespace[1009,1010] ident[1010,1013] right-parenthesis[1013,1014] whitespace[1014,1015] left-curly-bracket[1015,1016] whitespace[1016,1017] delim[1017,1018] ident[1018,1021] whitespace[1021,1022] left-curly-bracket[1022,1023] whitespace[1023,1024] ident[1024,1029] colon[1029,1030] whitespace[1030,1031] ident[1031,1034] whitespace[1034,1035] right-curly-bracket[1035,1036] whitespace[1036,1037] right-curly-bracket[1037,1038] whitespace[1038,1039] end=1039
```

## parses: tree

```
Stylesheet[275,1039]
  rules[0]: AtRule[396,411] name="layer" name[397,405]
    prelude[0]: Whitespace[405,406] value=" "
    prelude[1]: Ident[406,411] value="first"
  rules[1]: QualifiedRule[413,432] block[418,432]
    prelude[0]: Delim[413,414] value="."
    prelude[1]: Ident[414,417] value="t01"
    prelude[2]: Whitespace[417,418] value=" "
    declarations: Declaration[420,431] name="color" name[420,425] value[427,430]
      value: Ident[427,430] value="red"
  rules[2]: AtRule[433,448] name="layer" name[434,442]
    prelude[0]: Whitespace[442,443] value=" "
    prelude[1]: Ident[443,448] value="first"
  rules[3]: AtRule[518,577] name="keyframes" name[519,531] block[536,577]
    prelude[0]: Whitespace[531,532] value=" "
    prelude[1]: Ident[532,535] value="t02"
    prelude[2]: Whitespace[535,536] value=" "
    rules[0]: QualifiedRule[538,557] block[543,557]
      prelude[0]: Ident[538,542] value="from"
      prelude[1]: Whitespace[542,543] value=" "
      declarations: Declaration[545,556] name="opacity" name[545,552] value[554,555]
        value: Number[554,555] value=0 integer value[554,555]
    rules[1]: QualifiedRule[558,575] block[561,575]
      prelude[0]: Ident[558,560] value="to"
      prelude[1]: Whitespace[560,561] value=" "
      declarations: Declaration[563,574] name="opacity" name[563,570] value[572,573]
        value: Number[572,573] value=1 integer value[572,573]
  rules[4]: AtRule[636,686] name="media" name[637,645] block[663,686]
    prelude[0]: Whitespace[645,646] value=" "
    prelude[1]: SimpleBlock[646,662] value="("
      value[0]: Ident[647,656] value="min-width"
      value[1]: Colon[656,657] value=":"
      value[2]: Whitespace[657,658] value=" "
      value[3]: Dimension[658,661] name="px" value=1 integer name[659,661] value[658,659]
    prelude[2]: Whitespace[662,663] value=" "
    rules: QualifiedRule[665,684] block[670,684]
      prelude[0]: Delim[665,666] value="."
      prelude[1]: Ident[666,669] value="t03"
      prelude[2]: Whitespace[669,670] value=" "
      declarations: Declaration[672,683] name="color" name[672,677] value[679,682]
        value: Ident[679,682] value="red"
  rules[5]: QualifiedRule[743,762] block[748,762]
    prelude[0]: Delim[743,744] value="."
    prelude[1]: Ident[744,747] value="t04"
    prelude[2]: Whitespace[747,748] value=" "
    declarations: Declaration[750,761] name="color" name[750,755] value[757,760]
      value: Ident[757,760] value="red"
  rules[6]: AtRule[763,791] name="supports" name[764,775] block[789,791]
    prelude[0]: Whitespace[775,776] value=" "
    prelude[1]: SimpleBlock[776,788] value="("
      value[0]: Ident[777,782] value="color"
      value[1]: Colon[782,783] value=":"
      value[2]: Whitespace[783,784] value=" "
      value[3]: Ident[784,787] value="red"
    prelude[2]: Whitespace[788,789] value=" "
  rules[7]: AtRule[870,903] name="layer" name[871,879] block[880,903]
    prelude: Whitespace[879,880] value=" "
    rules: QualifiedRule[882,901] block[887,901]
      prelude[0]: Delim[882,883] value="."
      prelude[1]: Ident[883,886] value="t05"
      prelude[2]: Whitespace[886,887] value=" "
      declarations: Declaration[889,900] name="color" name[889,894] value[896,899]
        value: Ident[896,899] value="red"
  rules[8]: AtRule[904,938] name="layer" name[905,913] block[914,938]
    prelude: Whitespace[913,914] value=" "
    rules: QualifiedRule[916,936] block[921,936]
      prelude[0]: Delim[916,917] value="."
      prelude[1]: Ident[917,920] value="t05"
      prelude[2]: Whitespace[920,921] value=" "
      declarations: Declaration[923,935] name="color" name[923,928] value[930,934]
        value: Ident[930,934] value="blue"
  rules[9]: AtRule[985,1038] name="unknown-rule" name[986,1001] block[1015,1038]
    prelude[0]: Whitespace[1001,1002] value=" "
    prelude[1]: SimpleBlock[1002,1014] value="("
      value[0]: Ident[1003,1008] value="color"
      value[1]: Colon[1008,1009] value=":"
      value[2]: Whitespace[1009,1010] value=" "
      value[3]: Ident[1010,1013] value="red"
    prelude[2]: Whitespace[1014,1015] value=" "
    rules: QualifiedRule[1017,1036] block[1022,1036]
      prelude[0]: Delim[1017,1018] value="."
      prelude[1]: Ident[1018,1021] value="t06"
      prelude[2]: Whitespace[1021,1022] value=" "
      declarations: Declaration[1024,1035] name="color" name[1024,1029] value[1031,1034]
        value: Ident[1031,1034] value="red"
```

## prints {"mode":"beautify"}: code

```
/* An at-keyword may be written with CSS escapes, and `@\6c ayer` is then the
   same name as `@layer` — the tokenizer resolves the escape before anything
   reads the name. Each case below spells one that way and asks for the
   transform the plain spelling already gets. */

/*! the first statement of a layer is where it sits in the cascade, so a later
   copy of it never stands in for it */
@\6c ayer first;
.t01 {
  color: red;
}
@\6c ayer first;

/*! a keyframe selector is read under the rule it is written in */
@\6b eyframes t02 {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

/*! a media feature in the prelude is read as a range */
@\6d edia (min-width: 1px) {
  .t03 {
    color: red;
  }
}

/*! a condition whose block is empty paints nothing */
.t04 {
  color: red;
}
@\73 upports (color: red) {
}

/*! ...but each anonymous layer is a layer of its own, so the pair stands */
@\6c ayer {
  .t05 {
    color: red;
  }
}
@\6c ayer {
  .t05 {
    color: blue;
  }
}

/*! a name no table names takes no branch */
@\75 nknown-rule (color: red) {
  .t06 {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
/*! the first statement of a layer is where it sits in the cascade, so a later
   copy of it never stands in for it */@layer first;.t01{color:red}@layer first;/*! a keyframe selector is read under the rule it is written in */@keyframes t02{0%{opacity:0}to{opacity:1}}/*! a media feature in the prelude is read as a range */@media (width>=1px){.t03{color:red}}/*! a condition whose block is empty paints nothing */.t04{color:red}/*! ...but each anonymous layer is a layer of its own, so the pair stands */@layer{.t05{color:red}}@layer{.t05{color:blue}}/*! a name no table names takes no branch */@unknown-rule (color:red){.t06{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["and_chr 156","and_ff 159","and_qq 14.9","and_uc 15.5","android 156","chrome 156","chrome 155","chrome 154","chrome 153","chrome 152","chrome 151","chrome 150","chrome 109","edge 155","edge 154","edge 153","edge 152","firefox 159","firefox 158","firefox 156","firefox 155","firefox 153","ios_saf 27.0","ios_saf 26.6","ios_saf 26.5","ios_saf 18.5-18.7","kaios 3.0-3.1","kaios 2.5","op_mini all","op_mob 80","opera 135","opera 134","safari 27","safari 26.6","samsung 30","samsung 29"]}}: code

```
/*! the first statement of a layer is where it sits in the cascade, so a later
   copy of it never stands in for it */@layer first;.t01{color:red}@layer first;/*! a keyframe selector is read under the rule it is written in */@keyframes t02{0%{opacity:0}to{opacity:1}}/*! a media feature in the prelude is read as a range */@media (min-width:1px){.t03{color:red}}/*! a condition whose block is empty paints nothing */.t04{color:red}/*! ...but each anonymous layer is a layer of its own, so the pair stands */@layer{.t05{color:red}}@layer{.t05{color:blue}}/*! a name no table names takes no branch */@unknown-rule (color:red){.t06{color:red}}
```

## prints {"mode":"copy"}: code

```
/* An at-keyword may be written with CSS escapes, and `@\6c ayer` is then the
   same name as `@layer` — the tokenizer resolves the escape before anything
   reads the name. Each case below spells one that way and asks for the
   transform the plain spelling already gets. */

/*! the first statement of a layer is where it sits in the cascade, so a later
   copy of it never stands in for it */
@\6c ayer first;
.t01 { color: red }
@\6c ayer first;

/*! a keyframe selector is read under the rule it is written in */
@\6b eyframes t02 { from { opacity: 0 } to { opacity: 1 } }

/*! a media feature in the prelude is read as a range */
@\6d edia (min-width: 1px) { .t03 { color: red } }

/*! a condition whose block is empty paints nothing */
.t04 { color: red }
@\73 upports (color: red) {}

/*! ...but each anonymous layer is a layer of its own, so the pair stands */
@\6c ayer { .t05 { color: red } }
@\6c ayer { .t05 { color: blue } }

/*! a name no table names takes no branch */
@\75 nknown-rule (color: red) { .t06 { color: red } }

```
