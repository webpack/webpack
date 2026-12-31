## tokenizes: tokens

```
const[0,5] name[6,11] =[12,13] [[14,15] ][15,16] ;[16,17] function[18,26] name[27,34] ([34,35] name[35,40] )[40,41] {[42,43] name[44,49] .[49,50] name[50,54] ([54,55] typeof[55,61] name[62,67] )[67,68] ;[68,69] return[70,76] true[77,81] ;[81,82] }[83,84] function[85,93] name[94,101] ([101,102] name[102,107] )[107,108] {[109,110] return[112,118] name[119,124] ==/!=/===/!==[125,127] string[128,135|129,134]="first" &&[136,138] name[139,144] ==/!=/===/!==[145,147] string[148,156|149,155]="second" &&[157,159] name[160,167] ([167,168] name[168,173] )[173,174] ;[174,175] }[176,177] function[178,186] name[187,200] ([200,201] name[201,206] )[206,207] {[208,209] return[211,217] name[218,223] ==/!=/===/!==[224,227] string[228,235|229,234]="first" &&[236,238] name[239,244] ==/!=/===/!==[245,248] string[249,257|250,256]="second" &&[258,260] name[261,268] ([268,269] name[269,274] )[274,275] ;[275,276] }[277,278] function[279,287] name[288,300] ([300,301] name[301,306] )[306,307] {[308,309] return[311,317] string[318,325|319,324]="first" ==/!=/===/!==[326,328] name[329,334] &&[335,337] string[338,346|339,345]="second" ==/!=/===/!==[347,349] name[350,355] &&[356,358] name[359,366] ([366,367] name[367,372] )[372,373] ;[373,374] }[375,376] function[377,385] name[386,395] ([395,396] name[396,401] )[401,402] {[403,404] return[406,412] name[413,418] comment[419,440|421,438|419,421]/* ==/!=/===/!==[441,443] string[444,451|445,450]="first" &&[452,454] name[455,460] ==/!=/===/!==[461,463] string[464,472|465,471]="second" ;[472,473] }[474,475] const[476,481] name[482,490] =[491,492] {[493,494] name[495,500] :[500,501] num[502,503] ,[503,504] name[505,512] ([512,513] )[513,514] {[515,516] name[518,523] .[523,524] name[524,528] ([528,529] string[529,537|530,536]="coerce" +/-[538,539] this[540,544] .[544,545] name[545,550] )[550,551] ;[551,552] return[554,560] this[561,565] .[565,566] name[566,571] ++/--[571,573] ==/!=/===/!==[574,577] num[578,579] ?[580,581] string[582,589|583,588]="other" :[590,591] string[592,600|593,599]="second" ;[600,601] }[602,603] }[604,605] ;[605,606] name[607,614] .[614,615] name[615,618] ([618,619] name[619,626] ([626,627] name[627,635] )[635,636] ,[636,637] name[638,646] .[646,647] name[647,652] ,[652,653] name[654,667] ([667,668] name[668,676] )[676,677] ,[677,678] name[679,691] ([691,692] string[692,699|693,698]="other" )[699,700] ,[700,701] name[702,711] ([711,712] string[712,719|713,718]="first" )[719,720] )[720,721] ;[721,722] function[723,731] name[732,739] ([739,740] name[740,745] )[745,746] {[747,748] function[750,758] name[759,765] ([765,766] name[766,770] )[770,771] {[772,773] return[774,780] name[781,785] ==/!=/===/!==[786,788] string[789,796|790,795]="first" &&[797,799] name[800,804] ==/!=/===/!==[805,807] string[808,816|809,815]="second" ;[816,817] }[818,819] return[821,827] name[828,834] ([834,835] name[835,840] )[840,841] ;[841,842] }[843,844] name[845,852] .[852,853] name[853,856] ([856,857] name[857,864] ([864,865] string[865,872|866,871]="other" )[872,873] ,[873,874] name[875,880] .[880,881] name[881,885] ([885,886] string[886,889|887,888]="," )[889,890] )[890,891] ;[891,892] end=893
```

## parses: tree

```
Program[0,893] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="const"
    declarations: VariableDeclarator[6,16]
      id: Identifier[6,11] name="trace"
      init: ArrayExpression[14,16]
  body[1]: FunctionDeclaration[18,84]
    id: Identifier[27,34] name="forward"
    params: Identifier[35,40] name="value"
    body: BlockStatement[42,84]
      body[0]: ExpressionStatement[44,69]
        expression: CallExpression[44,68]
          callee: MemberExpression[44,54]
            object: Identifier[44,49] name="trace"
            property: Identifier[50,54] name="push"
          arguments: UnaryExpression[55,67] prefix operator="typeof"
            argument: Identifier[62,67] name="value"
      body[1]: ReturnStatement[70,82]
        argument: Literal[77,81] value=true raw="true"
  body[2]: FunctionDeclaration[85,177]
    id: Identifier[94,101] name="allowed"
    params: Identifier[102,107] name="value"
    body: BlockStatement[109,177]
      body: ReturnStatement[112,175]
        argument: LogicalExpression[119,174] operator="&&"
          left: LogicalExpression[119,156] operator="&&"
            left: BinaryExpression[119,135] operator="!="
              left: Identifier[119,124] name="value"
              right: Literal[128,135] value="first" raw="\"first\""
            right: BinaryExpression[139,156] operator="!="
              left: Identifier[139,144] name="value"
              right: Literal[148,156] value="second" raw="\"second\""
          right: CallExpression[160,174]
            callee: Identifier[160,167] name="forward"
            arguments: Identifier[168,173] name="value"
  body[3]: FunctionDeclaration[178,278]
    id: Identifier[187,200] name="strictAllowed"
    params: Identifier[201,206] name="value"
    body: BlockStatement[208,278]
      body: ReturnStatement[211,276]
        argument: LogicalExpression[218,275] operator="&&"
          left: LogicalExpression[218,257] operator="&&"
            left: BinaryExpression[218,235] operator="!=="
              left: Identifier[218,223] name="value"
              right: Literal[228,235] value="first" raw="\"first\""
            right: BinaryExpression[239,257] operator="!=="
              left: Identifier[239,244] name="value"
              right: Literal[249,257] value="second" raw="\"second\""
          right: CallExpression[261,275]
            callee: Identifier[261,268] name="forward"
            arguments: Identifier[269,274] name="value"
  body[4]: FunctionDeclaration[279,376]
    id: Identifier[288,300] name="alreadyFirst"
    params: Identifier[301,306] name="value"
    body: BlockStatement[308,376]
      body: ReturnStatement[311,374]
        argument: LogicalExpression[318,373] operator="&&"
          left: LogicalExpression[318,355] operator="&&"
            left: BinaryExpression[318,334] operator="!="
              left: Literal[318,325] value="first" raw="\"first\""
              right: Identifier[329,334] name="value"
            right: BinaryExpression[338,355] operator="!="
              left: Literal[338,346] value="second" raw="\"second\""
              right: Identifier[350,355] name="value"
          right: CallExpression[359,373]
            callee: Identifier[359,366] name="forward"
            arguments: Identifier[367,372] name="value"
  body[5]: FunctionDeclaration[377,475]
    id: Identifier[386,395] name="commented"
    params: Identifier[396,401] name="value"
    body: BlockStatement[403,475]
      body: ReturnStatement[406,473]
        argument: LogicalExpression[413,472] operator="&&"
          left: BinaryExpression[413,451] operator="!="
            left: Identifier[413,418] name="value"
            right: Literal[444,451] value="first" raw="\"first\""
          right: BinaryExpression[455,472] operator="!="
            left: Identifier[455,460] name="value"
            right: Literal[464,472] value="second" raw="\"second\""
  body[6]: VariableDeclaration[476,606] kind="const"
    declarations: VariableDeclarator[482,605]
      id: Identifier[482,490] name="changing"
      init: ObjectExpression[493,605]
        properties[0]: Property[495,503] kind="init"
          key: Identifier[495,500] name="count"
          value: Literal[502,503] value=0 raw="0"
        properties[1]: Property[505,603] method kind="init"
          key: Identifier[505,512] name="valueOf"
          value: FunctionExpression[512,603]
            body: BlockStatement[515,603]
              body[0]: ExpressionStatement[518,552]
                expression: CallExpression[518,551]
                  callee: MemberExpression[518,528]
                    object: Identifier[518,523] name="trace"
                    property: Identifier[524,528] name="push"
                  arguments: BinaryExpression[529,550] operator="+"
                    left: Literal[529,537] value="coerce" raw="\"coerce\""
                    right: MemberExpression[540,550]
                      object: ThisExpression[540,544]
                      property: Identifier[545,550] name="count"
              body[1]: ReturnStatement[554,601]
                argument: ConditionalExpression[561,600]
                  test: BinaryExpression[561,579] operator="==="
                    left: UpdateExpression[561,573] operator="++"
                      argument: MemberExpression[561,571]
                        object: ThisExpression[561,565]
                        property: Identifier[566,571] name="count"
                    right: Literal[578,579] value=0 raw="0"
                  consequent: Literal[582,589] value="other" raw="\"other\""
                  alternate: Literal[592,600] value="second" raw="\"second\""
  body[7]: ExpressionStatement[607,722]
    expression: CallExpression[607,721]
      callee: MemberExpression[607,618]
        object: Identifier[607,614] name="console"
        property: Identifier[615,618] name="log"
      arguments[0]: CallExpression[619,636]
        callee: Identifier[619,626] name="allowed"
        arguments: Identifier[627,635] name="changing"
      arguments[1]: MemberExpression[638,652]
        object: Identifier[638,646] name="changing"
        property: Identifier[647,652] name="count"
      arguments[2]: CallExpression[654,677]
        callee: Identifier[654,667] name="strictAllowed"
        arguments: Identifier[668,676] name="changing"
      arguments[3]: CallExpression[679,700]
        callee: Identifier[679,691] name="alreadyFirst"
        arguments: Literal[692,699] value="other" raw="\"other\""
      arguments[4]: CallExpression[702,720]
        callee: Identifier[702,711] name="commented"
        arguments: Literal[712,719] value="first" raw="\"first\""
  body[8]: FunctionDeclaration[723,844]
    id: Identifier[732,739] name="wrapper"
    params: Identifier[740,745] name="value"
    body: BlockStatement[747,844]
      body[0]: FunctionDeclaration[750,819]
        id: Identifier[759,765] name="nested"
        params: Identifier[766,770] name="item"
        body: BlockStatement[772,819]
          body: ReturnStatement[774,817]
            argument: LogicalExpression[781,816] operator="&&"
              left: BinaryExpression[781,796] operator="!="
                left: Identifier[781,785] name="item"
                right: Literal[789,796] value="first" raw="\"first\""
              right: BinaryExpression[800,816] operator="!="
                left: Identifier[800,804] name="item"
                right: Literal[808,816] value="second" raw="\"second\""
      body[1]: ReturnStatement[821,842]
        argument: CallExpression[828,841]
          callee: Identifier[828,834] name="nested"
          arguments: Identifier[835,840] name="value"
  body[9]: ExpressionStatement[845,892]
    expression: CallExpression[845,891]
      callee: MemberExpression[845,856]
        object: Identifier[845,852] name="console"
        property: Identifier[853,856] name="log"
      arguments[0]: CallExpression[857,873]
        callee: Identifier[857,864] name="wrapper"
        arguments: Literal[865,872] value="other" raw="\"other\""
      arguments[1]: CallExpression[875,890]
        callee: MemberExpression[875,885]
          object: Identifier[875,880] name="trace"
          property: Identifier[881,885] name="join"
        arguments: Literal[886,889] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
const trace = [];
function forward(value) {
  trace.push(typeof value);
  return true;
}
function allowed(value) {
  return value != "first" && value != "second" && forward(value);
}
function strictAllowed(value) {
  return value !== "first" && value !== "second" && forward(value);
}
function alreadyFirst(value) {
  return "first" != value && "second" != value && forward(value);
}
function commented(value) {
  return value != "first" && value != "second";
}
const changing = {
  count: 0,
  valueOf() {
    trace.push("coerce" + this.count);
    return this.count++ === 0 ? "other" : "second";
  },
};
console.log(
  allowed(changing),
  changing.count,
  strictAllowed(changing),
  alreadyFirst("other"),
  commented("first")
);
function wrapper(value) {
  function nested(item) {
    return item != "first" && item != "second";
  }
  return nested(value);
}
console.log(wrapper("other"), trace.join(","));
```

## prints {"mode":"minify"}: code

```
const trace=[];function forward(value){trace.push(typeof value);return true}function allowed(value){return value!="first"&&value!="second"&&forward(value)}function strictAllowed(value){return value!=="first"&&value!=="second"&&forward(value)}function alreadyFirst(value){return"first"!=value&&"second"!=value&&forward(value)}function commented(value){return value!="first"&&value!="second"}const changing={count:0,valueOf(){trace.push("coerce"+this.count);return this.count++===0?"other":"second"}};console.log(allowed(changing),changing.count,strictAllowed(changing),alreadyFirst("other"),commented("first"));function wrapper(value){function nested(item){return item!="first"&&item!="second"}return nested(value)}console.log(wrapper("other"),trace.join(","));
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false}: code

```
const trace=[];function forward(value){return trace.push(typeof value),!0}function allowed(value){return value!="first"&&value!="second"&&forward(value)}function strictAllowed(value){return value!=="first"&&value!=="second"&&forward(value)}function alreadyFirst(value){return value!="first"&&value!="second"&&forward(value)}function commented(value){return value!="first"&&value!="second"}const changing={count:0,valueOf(){return trace.push("coerce"+this.count),this.count++===0?"other":"second"}};console.log(allowed(changing),changing.count,strictAllowed(changing),alreadyFirst("other"),commented("first"));function wrapper(value){return value!="first"&&value!="second"}console.log(wrapper("other"),trace.join(","));
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":false}: code

```
const trace=[];function forward(e){return trace.push(typeof e),!0}function allowed(e){return e!="first"&&e!="second"&&forward(e)}function strictAllowed(e){return e!=="first"&&e!=="second"&&forward(e)}function alreadyFirst(e){return e!="first"&&e!="second"&&forward(e)}function commented(e){return e!="first"&&e!="second"}const changing={count:0,valueOf(){return trace.push("coerce"+this.count),this.count++===0?"other":"second"}};console.log(allowed(changing),changing.count,strictAllowed(changing),alreadyFirst("other"),commented("first"));function wrapper(e){return e!="first"&&e!="second"}console.log(wrapper("other"),trace.join(","));
```

## prints {"mode":"minify","compress":{"comparisons":false},"mangle":false,"module":false}: code

```
const trace=[];function forward(value){return trace.push(typeof value),!0}function allowed(value){return value!="first"&&value!="second"&&forward(value)}function strictAllowed(value){return value!=="first"&&value!=="second"&&forward(value)}function alreadyFirst(value){return value!="first"&&value!="second"&&forward(value)}function commented(value){return value!="first"&&value!="second"}const changing={count:0,valueOf(){return trace.push("coerce"+this.count),this.count++===0?"other":"second"}};console.log(allowed(changing),changing.count,strictAllowed(changing),alreadyFirst("other"),commented("first"));function wrapper(value){return value!="first"&&value!="second"}console.log(wrapper("other"),trace.join(","));
```

## prints {"mode":"minify","compress":{"defaults":false,"comparisons":true},"mangle":false,"module":false}: code

```
const trace=[];function forward(value){trace.push(typeof value);return!0}function allowed(value){return value!="first"&&value!="second"&&forward(value)}function strictAllowed(value){return value!=="first"&&value!=="second"&&forward(value)}function alreadyFirst(value){return value!="first"&&value!="second"&&forward(value)}function commented(value){return value!="first"&&value!="second"}const changing={count:0,valueOf(){trace.push("coerce"+this.count);return this.count++===0?"other":"second"}};console.log(allowed(changing),changing.count,strictAllowed(changing),alreadyFirst("other"),commented("first"));function wrapper(value){return value!="first"&&value!="second"}console.log(wrapper("other"),trace.join(","));
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"format":{"comments":"all"}}: code

```
const trace=[];function forward(value){return trace.push(typeof value),!0}function allowed(value){return value!="first"&&value!="second"&&forward(value)}function strictAllowed(value){return value!=="first"&&value!=="second"&&forward(value)}function alreadyFirst(value){return value!="first"&&value!="second"&&forward(value)}function commented(value){return value/* keep comparison */!="first"&&value!="second"}const changing={count:0,valueOf(){return trace.push("coerce"+this.count),this.count++===0?"other":"second"}};console.log(allowed(changing),changing.count,strictAllowed(changing),alreadyFirst("other"),commented("first"));function wrapper(value){return value!="first"&&value!="second"}console.log(wrapper("other"),trace.join(","));
```

## prints {"mode":"copy"}: code

```
const trace = [];
function forward(value) { trace.push(typeof value); return true; }
function allowed(value) {
 return value != "first" && value != "second" && forward(value);
}
function strictAllowed(value) {
 return value !== "first" && value !== "second" && forward(value);
}
function alreadyFirst(value) {
 return "first" != value && "second" != value && forward(value);
}
function commented(value) {
 return value /* keep comparison */ != "first" && value != "second";
}
const changing = { count: 0, valueOf() {
 trace.push("coerce" + this.count);
 return this.count++ === 0 ? "other" : "second";
} };
console.log(allowed(changing), changing.count, strictAllowed(changing), alreadyFirst("other"), commented("first"));
function wrapper(value) {
 function nested(item) { return item != "first" && item != "second"; }
 return nested(value);
}
console.log(wrapper("other"), trace.join(","));

```
