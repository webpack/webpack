## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,22] ,[22,23] name[24,28] ,[28,29] name[30,35] )[35,36] {[37,38] return[40,46] name[47,53] ||[54,56] !/~[57,58] ([58,59] name[59,63] &&[64,66] name[67,72] )[72,73] ;[73,74] }[75,76] function[77,85] name[86,95] ([95,96] name[96,102] ,[102,103] name[104,108] ,[108,109] name[110,115] ,[115,116] name[117,121] )[121,122] {[123,124] if[126,128] ([129,130] name[130,136] ||[137,139] comment[140,167|142,165|140,142]/* !/~[168,169] ([169,170] name[170,174] &&[175,177] name[178,183] )[183,184] )[184,185] {[186,187] if[190,192] ([193,194] name[194,198] )[198,199] name[200,207] .[207,208] name[208,211] ([211,212] string[212,223|213,222]="commented" )[223,224] ;[224,225] }[227,228] }[229,230] function[231,239] name[240,249] ([249,250] name[250,256] ,[256,257] name[258,262] ,[262,263] name[264,269] ,[269,270] name[271,275] )[275,276] {[277,278] if[280,282] ([283,284] name[284,290] ||[291,293] !/~[294,295] ([295,296] name[296,300] &&[301,303] name[304,309] )[309,310] )[310,311] {[312,313] if[316,318] ([319,320] name[320,324] )[324,325] name[326,333] .[333,334] name[334,337] ([337,338] string[338,343|339,342]="yes" )[343,344] ;[344,345] else[346,350] name[351,358] .[358,359] name[359,362] ([362,363] string[363,367|364,366]="no" )[367,368] ;[368,369] }[371,372] }[373,374] function[375,383] name[384,392] ([392,393] name[393,399] ,[399,400] name[401,405] ,[405,406] name[407,412] ,[412,413] name[414,418] )[418,419] {[420,421] return[423,429] ([430,431] name[431,437] &&[438,440] !/~[441,442] ([442,443] name[443,447] ||[448,450] name[451,456] )[456,457] )[457,458] ||[459,461] name[462,466] ;[466,467] }[468,469] var[470,473] name[474,480] =[481,482] {[483,484] }[484,485] ;[485,486] name[487,494] .[494,495] name[495,498] ([498,499] name[499,505] ([505,506] name[506,512] ,[512,513] true[514,518] ,[518,519] true[520,524] )[524,525] ==/!=/===/!==[526,529] name[530,536] ,[536,537] name[538,544] ([544,545] false[545,550] ,[550,551] true[552,556] ,[556,557] true[558,562] )[562,563] )[563,564] ;[564,565] name[566,575] ([575,576] false[576,581] ,[581,582] false[583,588] ,[588,589] true[590,594] ,[594,595] true[596,600] )[600,601] ;[601,602] name[603,612] ([612,613] false[613,618] ,[618,619] false[620,625] ,[625,626] true[627,631] ,[631,632] false[633,638] )[638,639] ;[639,640] name[641,648] .[648,649] name[649,652] ([652,653] name[653,661] ([661,662] true[662,666] ,[666,667] false[668,673] ,[673,674] false[675,680] ,[680,681] string[682,689|683,688]="other" )[689,690] ,[690,691] name[692,700] ([700,701] true[701,705] ,[705,706] true[707,711] ,[711,712] false[713,718] ,[718,719] string[720,727|721,726]="other" )[727,728] )[728,729] ;[729,730] end=731
```

## parses: tree

```
Program[0,731] sourceType="module"
  body[0]: FunctionDeclaration[0,76]
    id: Identifier[9,15] name="direct"
    params[0]: Identifier[16,22] name="prefix"
    params[1]: Identifier[24,28] name="left"
    params[2]: Identifier[30,35] name="right"
    body: BlockStatement[37,76]
      body: ReturnStatement[40,74]
        argument: LogicalExpression[47,73] operator="||"
          left: Identifier[47,53] name="prefix"
          right: UnaryExpression[57,73] prefix operator="!"
            argument: LogicalExpression[59,72] operator="&&"
              left: Identifier[59,63] name="left"
              right: Identifier[67,72] name="right"
  body[1]: FunctionDeclaration[77,230]
    id: Identifier[86,95] name="commented"
    params[0]: Identifier[96,102] name="prefix"
    params[1]: Identifier[104,108] name="left"
    params[2]: Identifier[110,115] name="right"
    params[3]: Identifier[117,121] name="next"
    body: BlockStatement[123,230]
      body: IfStatement[126,228]
        test: LogicalExpression[130,184] operator="||"
          left: Identifier[130,136] name="prefix"
          right: UnaryExpression[168,184] prefix operator="!"
            argument: LogicalExpression[170,183] operator="&&"
              left: Identifier[170,174] name="left"
              right: Identifier[178,183] name="right"
        consequent: BlockStatement[186,228]
          body: IfStatement[190,225]
            test: Identifier[194,198] name="next"
            consequent: ExpressionStatement[200,225]
              expression: CallExpression[200,224]
                callee: MemberExpression[200,211]
                  object: Identifier[200,207] name="console"
                  property: Identifier[208,211] name="log"
                arguments: Literal[212,223] value="commented" raw="\"commented\""
  body[2]: FunctionDeclaration[231,374]
    id: Identifier[240,249] name="alternate"
    params[0]: Identifier[250,256] name="prefix"
    params[1]: Identifier[258,262] name="left"
    params[2]: Identifier[264,269] name="right"
    params[3]: Identifier[271,275] name="next"
    body: BlockStatement[277,374]
      body: IfStatement[280,372]
        test: LogicalExpression[284,310] operator="||"
          left: Identifier[284,290] name="prefix"
          right: UnaryExpression[294,310] prefix operator="!"
            argument: LogicalExpression[296,309] operator="&&"
              left: Identifier[296,300] name="left"
              right: Identifier[304,309] name="right"
        consequent: BlockStatement[312,372]
          body: IfStatement[316,369]
            test: Identifier[320,324] name="next"
            consequent: ExpressionStatement[326,345]
              expression: CallExpression[326,344]
                callee: MemberExpression[326,337]
                  object: Identifier[326,333] name="console"
                  property: Identifier[334,337] name="log"
                arguments: Literal[338,343] value="yes" raw="\"yes\""
            alternate: ExpressionStatement[351,369]
              expression: CallExpression[351,368]
                callee: MemberExpression[351,362]
                  object: Identifier[351,358] name="console"
                  property: Identifier[359,362] name="log"
                arguments: Literal[363,367] value="no" raw="\"no\""
  body[3]: FunctionDeclaration[375,469]
    id: Identifier[384,392] name="opposite"
    params[0]: Identifier[393,399] name="prefix"
    params[1]: Identifier[401,405] name="left"
    params[2]: Identifier[407,412] name="right"
    params[3]: Identifier[414,418] name="next"
    body: BlockStatement[420,469]
      body: ReturnStatement[423,467]
        argument: LogicalExpression[430,466] operator="||"
          left: LogicalExpression[431,457] operator="&&"
            left: Identifier[431,437] name="prefix"
            right: UnaryExpression[441,457] prefix operator="!"
              argument: LogicalExpression[443,456] operator="||"
                left: Identifier[443,447] name="left"
                right: Identifier[451,456] name="right"
          right: Identifier[462,466] name="next"
  body[4]: VariableDeclaration[470,486] kind="var"
    declarations: VariableDeclarator[474,485]
      id: Identifier[474,480] name="object"
      init: ObjectExpression[483,485]
  body[5]: ExpressionStatement[487,565]
    expression: CallExpression[487,564]
      callee: MemberExpression[487,498]
        object: Identifier[487,494] name="console"
        property: Identifier[495,498] name="log"
      arguments[0]: BinaryExpression[499,536] operator="==="
        left: CallExpression[499,525]
          callee: Identifier[499,505] name="direct"
          arguments[0]: Identifier[506,512] name="object"
          arguments[1]: Literal[514,518] value=true raw="true"
          arguments[2]: Literal[520,524] value=true raw="true"
        right: Identifier[530,536] name="object"
      arguments[1]: CallExpression[538,563]
        callee: Identifier[538,544] name="direct"
        arguments[0]: Literal[545,550] value=false raw="false"
        arguments[1]: Literal[552,556] value=true raw="true"
        arguments[2]: Literal[558,562] value=true raw="true"
  body[6]: ExpressionStatement[566,602]
    expression: CallExpression[566,601]
      callee: Identifier[566,575] name="commented"
      arguments[0]: Literal[576,581] value=false raw="false"
      arguments[1]: Literal[583,588] value=false raw="false"
      arguments[2]: Literal[590,594] value=true raw="true"
      arguments[3]: Literal[596,600] value=true raw="true"
  body[7]: ExpressionStatement[603,640]
    expression: CallExpression[603,639]
      callee: Identifier[603,612] name="alternate"
      arguments[0]: Literal[613,618] value=false raw="false"
      arguments[1]: Literal[620,625] value=false raw="false"
      arguments[2]: Literal[627,631] value=true raw="true"
      arguments[3]: Literal[633,638] value=false raw="false"
  body[8]: ExpressionStatement[641,730]
    expression: CallExpression[641,729]
      callee: MemberExpression[641,652]
        object: Identifier[641,648] name="console"
        property: Identifier[649,652] name="log"
      arguments[0]: CallExpression[653,690]
        callee: Identifier[653,661] name="opposite"
        arguments[0]: Literal[662,666] value=true raw="true"
        arguments[1]: Literal[668,673] value=false raw="false"
        arguments[2]: Literal[675,680] value=false raw="false"
        arguments[3]: Literal[682,689] value="other" raw="\"other\""
      arguments[1]: CallExpression[692,728]
        callee: Identifier[692,700] name="opposite"
        arguments[0]: Literal[701,705] value=true raw="true"
        arguments[1]: Literal[707,711] value=true raw="true"
        arguments[2]: Literal[713,718] value=false raw="false"
        arguments[3]: Literal[720,727] value="other" raw="\"other\""
```

## prints {"mode":"beautify"}: code

```
function direct(prefix, left, right) {
  return prefix || !(left && right);
}
function commented(prefix, left, right, next) {
  if (prefix || !(left && right)) {
    if (next) console.log("commented");
  }
}
function alternate(prefix, left, right, next) {
  if (prefix || !(left && right)) {
    if (next) console.log("yes"); else console.log("no");
  }
}
function opposite(prefix, left, right, next) {
  return prefix && !(left || right) || next;
}
var object = {};
console.log(direct(object, true, true) === object, direct(false, true, true));
commented(false, false, true, true);
alternate(false, false, true, false);
console.log(
  opposite(true, false, false, "other"),
  opposite(true, true, false, "other")
);
```

## prints {"mode":"minify"}: code

```
function direct(prefix,left,right){return prefix||!(left&&right)}function commented(prefix,left,right,next){if(prefix||!(left&&right)){if(next)console.log("commented")}}function alternate(prefix,left,right,next){if(prefix||!(left&&right)){if(next)console.log("yes");else console.log("no")}}function opposite(prefix,left,right,next){return prefix&&!(left||right)||next}var object={};console.log(direct(object,true,true)===object,direct(false,true,true));commented(false,false,true,true);alternate(false,false,true,false);console.log(opposite(true,false,false,"other"),opposite(true,true,false,"other"));
```

## prints {"mode":"minify","compress":{"inline":false,"reduce_funcs":false},"mangle":false,"ecma":2020,"format":{"comments":"all"}}: code

```
function direct(prefix,left,right){return prefix||!left||!right}function commented(prefix,left,right,next){if(prefix||/* keep grouped negation */!(left&&right))if(next)console.log(`commented`)}function alternate(prefix,left,right,next){if(prefix||!left||!right)console.log(next?`yes`:`no`)}function opposite(prefix,left,right,next){return prefix&&!left&&!right||next}var object={};console.log(direct(object,!0,!0)===object,direct(!1,!0,!0)),commented(!1,!1,!0,!0),alternate(!1,!1,!0,!1),console.log(opposite(!0,!1,!1,`other`),opposite(!0,!0,!1,`other`));
```

## prints {"mode":"copy"}: code

```
function direct(prefix, left, right) {
 return prefix || !(left && right);
}
function commented(prefix, left, right, next) {
 if (prefix || /* keep grouped negation */ !(left && right)) {
  if (next) console.log("commented");
 }
}
function alternate(prefix, left, right, next) {
 if (prefix || !(left && right)) {
  if (next) console.log("yes"); else console.log("no");
 }
}
function opposite(prefix, left, right, next) {
 return (prefix && !(left || right)) || next;
}
var object = {};
console.log(direct(object, true, true) === object, direct(false, true, true));
commented(false, false, true, true);
alternate(false, false, true, false);
console.log(opposite(true, false, false, "other"), opposite(true, true, false, "other"));

```

## prints {"mode":"minify","compress":{"inline":false,"reduce_funcs":false},"mangle":false,"ecma":2020,"format":{"comments":"all","ecma":2020}}: code

```
function direct(prefix,left,right){return prefix||!left||!right}function commented(prefix,left,right,next){if(prefix||/* keep grouped negation */!(left&&right))if(next)console.log(`commented`)}function alternate(prefix,left,right,next){if(prefix||!left||!right)console.log(next?`yes`:`no`)}function opposite(prefix,left,right,next){return prefix&&!left&&!right||next}var object={};console.log(direct(object,!0,!0)===object,direct(!1,!0,!0)),commented(!1,!1,!0,!0),alternate(!1,!1,!0,!1),console.log(opposite(!0,!1,!1,`other`),opposite(!0,!0,!1,`other`));
```

## prints {"mode":"minify","compress":false,"mangle":false,"ecma":2020,"format":{"comments":"all","ecma":2020}}: code

```
function direct(prefix,left,right){return prefix||!(left&&right)}function commented(prefix,left,right,next){if(prefix||/* keep grouped negation */!(left&&right)){if(next)console.log("commented")}}function alternate(prefix,left,right,next){if(prefix||!(left&&right)){if(next)console.log("yes");else console.log("no")}}function opposite(prefix,left,right,next){return prefix&&!(left||right)||next}var object={};console.log(direct(object,true,true)===object,direct(false,true,true));commented(false,false,true,true);alternate(false,false,true,false);console.log(opposite(true,false,false,"other"),opposite(true,true,false,"other"));
```
