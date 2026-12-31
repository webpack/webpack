## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,11] )[11,12] {[13,14] case[17,21] string[22,27|23,26]="bar" :[27,28] name[33,44] ([44,45] )[45,46] ;[46,47] case[51,55] string[56,61|57,60]="baz" :[61,62] name[67,79] ([79,80] )[80,81] ;[81,82] }[83,84] switch[86,92] ([93,94] name[94,97] )[97,98] {[99,100] case[104,108] string[109,114|110,113]="bar" :[114,115] name[120,131] ([131,132] )[132,133] ;[133,134] case[138,142] string[143,148|144,147]="baz" :[148,149] name[154,166] ([166,167] )[167,168] ;[168,169] }[170,171] switch[173,179] ([180,181] name[181,184] )[184,185] {[186,187] case[190,194] string[195,200|196,199]="bar" :[200,201] name[206,217] ([217,218] )[218,219] ;[219,220] case[224,228] string[229,234|230,233]="baz" :[234,235] name[240,252] ([252,253] )[253,254] ;[254,255] }[257,258] switch[260,266] ([267,268] name[268,271] )[271,272] {[273,274] case[277,281] string[282,287|283,286]="bar" :[287,288] name[293,304] ([304,305] )[305,306] ;[306,307] case[313,317] string[318,323|319,322]="baz" :[323,324] name[329,341] ([341,342] )[342,343] ;[343,344] }[345,346] switch[348,354] ([355,356] name[356,357] )[357,358] {[359,360] case[363,367] name[368,369] :[369,370] name[375,379] ([379,380] )[380,381] ;[381,382] break[388,393] ;[393,394] case[398,402] name[403,404] :[404,405] name[410,414] ([414,415] )[415,416] ;[416,417] break[423,428] ;[428,429] }[430,431] switch[433,439] ([440,441] name[441,442] )[442,443] {[444,445] case[448,452] name[453,454] :[454,455] if[460,462] ([463,464] num[464,465] )[465,466] {[467,468] }[468,469] ;[469,470] name[475,476] ;[476,477] }[478,479] switch[481,487] ([488,489] name[489,490] )[490,491] {[492,493] case[496,500] name[501,502] :[502,503] case[506,510] name[511,512] :[512,513] name[518,522] ([522,523] )[523,524] ;[524,525] case[529,533] name[534,535] :[535,536] name[541,545] ([545,546] )[546,547] ;[547,548] }[549,550] switch[552,558] ([559,560] name[560,561] )[561,562] {[563,564] case[567,571] name[572,573] :[573,574] case[575,579] name[580,581] :[581,582] name[587,591] ([591,592] )[592,593] ;[593,594] case[598,602] name[603,604] :[604,605] name[610,614] ([614,615] )[615,616] ;[616,617] }[618,619] end=620
```

## parses: tree

```
Program[0,620] sourceType="module"
  body[0]: SwitchStatement[0,84]
    discriminant: Identifier[8,11] name="foo"
    cases[0]: SwitchCase[17,47]
      test: Literal[22,27] value="bar" raw="\"bar\""
      consequent: ExpressionStatement[33,47]
        expression: CallExpression[33,46]
          callee: Identifier[33,44] name="doSomething"
    cases[1]: SwitchCase[51,82]
      test: Literal[56,61] value="baz" raw="\"baz\""
      consequent: ExpressionStatement[67,82]
        expression: CallExpression[67,81]
          callee: Identifier[67,79] name="doOtherThing"
  body[1]: SwitchStatement[86,171]
    discriminant: Identifier[94,97] name="foo"
    cases[0]: SwitchCase[104,134]
      test: Literal[109,114] value="bar" raw="\"bar\""
      consequent: ExpressionStatement[120,134]
        expression: CallExpression[120,133]
          callee: Identifier[120,131] name="doSomething"
    cases[1]: SwitchCase[138,169]
      test: Literal[143,148] value="baz" raw="\"baz\""
      consequent: ExpressionStatement[154,169]
        expression: CallExpression[154,168]
          callee: Identifier[154,166] name="doOtherThing"
  body[2]: SwitchStatement[173,258]
    discriminant: Identifier[181,184] name="foo"
    cases[0]: SwitchCase[190,220]
      test: Literal[195,200] value="bar" raw="\"bar\""
      consequent: ExpressionStatement[206,220]
        expression: CallExpression[206,219]
          callee: Identifier[206,217] name="doSomething"
    cases[1]: SwitchCase[224,255]
      test: Literal[229,234] value="baz" raw="\"baz\""
      consequent: ExpressionStatement[240,255]
        expression: CallExpression[240,254]
          callee: Identifier[240,252] name="doOtherThing"
  body[3]: SwitchStatement[260,346]
    discriminant: Identifier[268,271] name="foo"
    cases[0]: SwitchCase[277,307]
      test: Literal[282,287] value="bar" raw="\"bar\""
      consequent: ExpressionStatement[293,307]
        expression: CallExpression[293,306]
          callee: Identifier[293,304] name="doSomething"
    cases[1]: SwitchCase[313,344]
      test: Literal[318,323] value="baz" raw="\"baz\""
      consequent: ExpressionStatement[329,344]
        expression: CallExpression[329,343]
          callee: Identifier[329,341] name="doOtherThing"
  body[4]: SwitchStatement[348,431]
    discriminant: Identifier[356,357] name="x"
    cases[0]: SwitchCase[363,394]
      test: Identifier[368,369] name="y"
      consequent[0]: ExpressionStatement[375,382]
        expression: CallExpression[375,381]
          callee: Identifier[375,379] name="call"
      consequent[1]: BreakStatement[388,394]
    cases[1]: SwitchCase[398,429]
      test: Identifier[403,404] name="z"
      consequent[0]: ExpressionStatement[410,417]
        expression: CallExpression[410,416]
          callee: Identifier[410,414] name="call"
      consequent[1]: BreakStatement[423,429]
  body[5]: SwitchStatement[433,479]
    discriminant: Identifier[441,442] name="a"
    cases: SwitchCase[448,477]
      test: Identifier[453,454] name="b"
      consequent[0]: IfStatement[460,469]
        test: Literal[464,465] value=1 raw="1"
        consequent: BlockStatement[467,469]
      consequent[1]: EmptyStatement[469,470]
      consequent[2]: ExpressionStatement[475,477]
        expression: Identifier[475,476] name="c"
  body[6]: SwitchStatement[481,550]
    discriminant: Identifier[489,490] name="a"
    cases[0]: SwitchCase[496,503]
      test: Identifier[501,502] name="x"
    cases[1]: SwitchCase[506,525]
      test: Identifier[511,512] name="y"
      consequent: ExpressionStatement[518,525]
        expression: CallExpression[518,524]
          callee: Identifier[518,522] name="call"
    cases[2]: SwitchCase[529,548]
      test: Identifier[534,535] name="z"
      consequent: ExpressionStatement[541,548]
        expression: CallExpression[541,547]
          callee: Identifier[541,545] name="call"
  body[7]: SwitchStatement[552,619]
    discriminant: Identifier[560,561] name="a"
    cases[0]: SwitchCase[567,574]
      test: Identifier[572,573] name="x"
    cases[1]: SwitchCase[575,594]
      test: Identifier[580,581] name="y"
      consequent: ExpressionStatement[587,594]
        expression: CallExpression[587,593]
          callee: Identifier[587,591] name="call"
    cases[2]: SwitchCase[598,617]
      test: Identifier[603,604] name="z"
      consequent: ExpressionStatement[610,617]
        expression: CallExpression[610,616]
          callee: Identifier[610,614] name="call"
```

## prints {"mode":"beautify"}: code

```
switch (foo) {
  case "bar":
    doSomething();
  case "baz":
    doOtherThing();
}

switch (foo) {
  case "bar":
    doSomething();
  case "baz":
    doOtherThing();
}

switch (foo) {
  case "bar":
    doSomething();
  case "baz":
    doOtherThing();
}

switch (foo) {
  case "bar":
    doSomething();
  case "baz":
    doOtherThing();
}

switch (x) {
  case y:
    call();
    break;
  case z:
    call();
    break;
}

switch (a) {
  case b:
    if (1) {}
    ;
    c;
}

switch (a) {
  case x:
  case y:
    call();
  case z:
    call();
}

switch (a) {
  case x:
  case y:
    call();
  case z:
    call();
}
```

## prints {"mode":"minify"}: code

```
switch(foo){case"bar":doSomething();case"baz":doOtherThing()}switch(foo){case"bar":doSomething();case"baz":doOtherThing()}switch(foo){case"bar":doSomething();case"baz":doOtherThing()}switch(foo){case"bar":doSomething();case"baz":doOtherThing()}switch(x){case y:call();break;case z:call();break}switch(a){case b:if(1){};c}switch(a){case x:case y:call();case z:call()}switch(a){case x:case y:call();case z:call()}
```

## prints {"mode":"copy"}: code

```
switch (foo) {
  case "bar":
    doSomething();

  case "baz":
    doOtherThing();
}

switch (foo) {

  case "bar":
    doSomething();

  case "baz":
    doOtherThing();
}

switch (foo) {
  case "bar":
    doSomething();

  case "baz":
    doOtherThing();

}

switch (foo) {
  case "bar":
    doSomething();



  case "baz":
    doOtherThing();
}

switch (x) {
  case y:
    call();

    break;

  case z:
    call();

    break;
}

switch (a) {
  case b:
    if (1) {};
    c;
}

switch (a) {
  case x:
  case y:
    call();

  case z:
    call();
}

switch (a) {
  case x: case y:
    call();

  case z:
    call();
}

```
