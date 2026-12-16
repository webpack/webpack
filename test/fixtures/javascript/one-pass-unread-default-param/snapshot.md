## tokenizes: tokens

```
comment[0,73|2,73|0,2]// comment[74,127|76,127|74,76]// ([128,129] function[129,137] ([138,139] name[139,143] ,[143,144] name[145,151] =[152,153] string[154,160|155,159]="FAIL" )[160,161] {[162,163] name[165,172] .[172,173] name[173,176] ([176,177] name[177,181] )[181,182] ;[182,183] }[184,185] )[185,186] ([186,187] string[187,193|188,192]="PASS" )[193,194] ;[194,195] ([196,197] function[197,205] ([206,207] name[207,211] ,[211,212] name[213,219] =[220,221] num[222,223] ,[223,224] name[225,229] )[229,230] {[231,232] name[234,241] .[241,242] name[242,245] ([245,246] name[246,250] ,[250,251] name[252,256] )[256,257] ;[257,258] }[259,260] )[260,261] ([261,262] string[262,269|263,268]="first" ,[269,270] void[271,275] num[276,277] ,[277,278] string[279,285|280,284]="last" )[285,286] ;[286,287] ([288,289] function[289,297] ([298,299] name[299,303] ,[303,304] name[305,311] =[312,313] num[314,315] )[315,316] {[317,318] name[320,327] .[327,328] name[328,331] ([331,332] name[332,336] )[336,337] ;[337,338] }[339,340] )[340,341] ([341,342] string[342,347|343,346]="ran" ,[347,348] name[349,356] .[356,357] name[357,360] ([360,361] string[361,373|362,372]="runs first" )[373,374] )[374,375] ;[375,376] comment[377,428|379,428|377,379]// ([429,430] function[430,438] ([439,440] name[440,444] ,[444,445] name[446,452] =[453,454] num[455,456] )[456,457] {[458,459] name[461,468] .[468,469] name[469,472] ([472,473] name[473,477] ,[477,478] name[479,488] .[488,489] name[489,495] )[495,496] ;[496,497] }[498,499] )[499,500] ([500,501] string[501,507|502,506]="args" ,[507,508] num[509,510] )[510,511] ;[511,512] end=513
```

## parses: tree

```
Program[0,513] sourceType="module"
  body[0]: ExpressionStatement[128,195]
    expression: CallExpression[128,194]
      callee: FunctionExpression[129,185]
        params[0]: Identifier[139,143] name="word"
        params[1]: AssignmentPattern[145,160]
          left: Identifier[145,151] name="unused"
          right: Literal[154,160] value="FAIL" raw="\"FAIL\""
        body: BlockStatement[162,185]
          body: ExpressionStatement[165,183]
            expression: CallExpression[165,182]
              callee: MemberExpression[165,176]
                object: Identifier[165,172] name="console"
                property: Identifier[173,176] name="log"
              arguments: Identifier[177,181] name="word"
      arguments: Literal[187,193] value="PASS" raw="\"PASS\""
  body[1]: ExpressionStatement[196,287]
    expression: CallExpression[196,286]
      callee: FunctionExpression[197,260]
        params[0]: Identifier[207,211] name="word"
        params[1]: AssignmentPattern[213,223]
          left: Identifier[213,219] name="unused"
          right: Literal[222,223] value=1 raw="1"
        params[2]: Identifier[225,229] name="last"
        body: BlockStatement[231,260]
          body: ExpressionStatement[234,258]
            expression: CallExpression[234,257]
              callee: MemberExpression[234,245]
                object: Identifier[234,241] name="console"
                property: Identifier[242,245] name="log"
              arguments[0]: Identifier[246,250] name="word"
              arguments[1]: Identifier[252,256] name="last"
      arguments[0]: Literal[262,269] value="first" raw="\"first\""
      arguments[1]: UnaryExpression[271,277] prefix operator="void"
        argument: Literal[276,277] value=0 raw="0"
      arguments[2]: Literal[279,285] value="last" raw="\"last\""
  body[2]: ExpressionStatement[288,376]
    expression: CallExpression[288,375]
      callee: FunctionExpression[289,340]
        params[0]: Identifier[299,303] name="word"
        params[1]: AssignmentPattern[305,315]
          left: Identifier[305,311] name="unused"
          right: Literal[314,315] value=2 raw="2"
        body: BlockStatement[317,340]
          body: ExpressionStatement[320,338]
            expression: CallExpression[320,337]
              callee: MemberExpression[320,331]
                object: Identifier[320,327] name="console"
                property: Identifier[328,331] name="log"
              arguments: Identifier[332,336] name="word"
      arguments[0]: Literal[342,347] value="ran" raw="\"ran\""
      arguments[1]: CallExpression[349,374]
        callee: MemberExpression[349,360]
          object: Identifier[349,356] name="console"
          property: Identifier[357,360] name="log"
        arguments: Literal[361,373] value="runs first" raw="\"runs first\""
  body[3]: ExpressionStatement[429,512]
    expression: CallExpression[429,511]
      callee: FunctionExpression[430,499]
        params[0]: Identifier[440,444] name="word"
        params[1]: AssignmentPattern[446,456]
          left: Identifier[446,452] name="unused"
          right: Literal[455,456] value=1 raw="1"
        body: BlockStatement[458,499]
          body: ExpressionStatement[461,497]
            expression: CallExpression[461,496]
              callee: MemberExpression[461,472]
                object: Identifier[461,468] name="console"
                property: Identifier[469,472] name="log"
              arguments[0]: Identifier[473,477] name="word"
              arguments[1]: MemberExpression[479,495]
                object: Identifier[479,488] name="arguments"
                property: Identifier[489,495] name="length"
      arguments[0]: Literal[501,507] value="args" raw="\"args\""
      arguments[1]: Literal[509,510] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
(
  function (word, unused = "FAIL") {
    console.log(word);
  }
)("PASS");
(
  function (word, unused = 1, last) {
    console.log(word, last);
  }
)("first", void 0, "last");
(
  function (word, unused = 2) {
    console.log(word);
  }
)("ran", console.log("runs first"));
(
  function (word, unused = 1) {
    console.log(word, arguments.length);
  }
)("args", 2);
```

## prints {"mode":"minify"}: code

```
(function(word,unused="FAIL"){console.log(word)})("PASS");(function(word,unused=1,last){console.log(word,last)})("first",void 0,"last");(function(word,unused=2){console.log(word)})("ran",console.log("runs first"));(function(word,unused=1){console.log(word,arguments.length)})("args",2);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log("PASS"),console.log("first","last"),function(){console.log("ran")}(console.log("runs first")),function(word,unused=1){console.log(word,arguments.length)}("args",2);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log("PASS"),console.log("first","last"),function(){console.log("ran")}(console.log("runs first")),function(word,unused=1){console.log(word,arguments.length)}("args",2);
```

## prints {"mode":"copy"}: code

```
// A parameter nothing reads defaulting to a literal leaves the constants
// passed to the others to print where they are read.
(function (word, unused = "FAIL") {
	console.log(word);
})("PASS");
(function (word, unused = 1, last) {
	console.log(word, last);
})("first", void 0, "last");
(function (word, unused = 2) {
	console.log(word);
})("ran", console.log("runs first"));
// One reading `arguments` keeps what it is passed.
(function (word, unused = 1) {
	console.log(word, arguments.length);
})("args", 2);

```
