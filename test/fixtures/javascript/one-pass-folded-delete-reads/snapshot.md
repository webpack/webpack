## tokenizes: tokens

```
comment[0,67|2,67|0,2]// function[68,76] name[77,78] ([78,79] )[79,80] {[81,82] }[82,83] name[84,91] .[91,92] name[92,95] ([95,96] delete[96,102] ([103,104] name[104,105] ([105,106] )[106,107] ,[107,108] name[109,118] )[118,119] )[119,120] ;[120,121] name[122,129] .[129,130] name[130,133] ([133,134] delete[134,140] ([141,142] name[142,143] ([143,144] )[144,145] ,[145,146] void[147,151] num[152,153] )[153,154] )[154,155] ;[155,156] name[157,164] .[164,165] name[165,168] ([168,169] delete[169,175] ([176,177] name[177,178] ([178,179] )[179,180] ,[180,181] num[182,183] /[184,185] num[186,187] )[187,188] )[188,189] ;[189,190] function[191,199] name[200,201] ([201,202] )[202,203] {[204,205] }[205,206] name[207,214] .[214,215] name[215,218] ([218,219] !/~[219,220] delete[220,226] ([227,228] name[228,229] ([229,230] )[230,231] ,[231,232] num[233,234] )[234,235] ,[235,236] typeof[237,243] delete[244,250] ([251,252] name[252,253] ([253,254] )[254,255] ,[255,256] num[257,258] )[258,259] ,[259,260] [[261,262] delete[262,268] ([269,270] name[270,271] ([271,272] )[272,273] ,[273,274] num[275,276] )[276,277] ][277,278] )[278,279] ;[279,280] function[281,289] name[290,291] ([291,292] )[292,293] {[294,295] }[295,296] var[297,300] name[301,302] =[303,304] delete[305,311] ([312,313] name[313,314] ([314,315] )[315,316] ,[316,317] num[318,319] )[319,320] ?[321,322] string[323,326|324,325]="y" :[327,328] string[329,332|330,331]="n" ;[332,333] name[334,341] .[341,342] name[342,345] ([345,346] name[346,347] )[347,348] ;[348,349] comment[350,386|352,386|350,352]// function[387,395] name[396,397] ([397,398] )[398,399] {[400,401] name[403,410] .[410,411] name[411,414] ([414,415] string[415,418|416,417]="g" )[418,419] ;[419,420] }[421,422] name[423,430] .[430,431] name[431,434] ([434,435] delete[435,441] ([442,443] name[443,444] ([444,445] )[445,446] ,[446,447] num[448,449] )[449,450] )[450,451] ;[451,452] var[453,456] name[457,460] =[461,462] {[463,464] name[465,466] :[466,467] num[468,469] }[470,471] ;[471,472] function[473,481] name[482,483] ([483,484] )[484,485] {[486,487] }[487,488] name[489,496] .[496,497] name[497,500] ([500,501] delete[501,507] ([508,509] name[509,510] ([510,511] )[511,512] ,[512,513] name[514,517] )[517,518] .[518,519] name[519,520] ,[520,521] name[522,525] )[525,526] ;[526,527] end=528
```

## parses: tree

```
Program[0,528] sourceType="module"
  body[0]: FunctionDeclaration[68,83]
    id: Identifier[77,78] name="f"
    body: BlockStatement[81,83]
  body[1]: ExpressionStatement[84,121]
    expression: CallExpression[84,120]
      callee: MemberExpression[84,95]
        object: Identifier[84,91] name="console"
        property: Identifier[92,95] name="log"
      arguments: UnaryExpression[96,119] prefix operator="delete"
        argument: SequenceExpression[104,118]
          expressions[0]: CallExpression[104,107]
            callee: Identifier[104,105] name="f"
          expressions[1]: Identifier[109,118] name="undefined"
  body[2]: ExpressionStatement[122,156]
    expression: CallExpression[122,155]
      callee: MemberExpression[122,133]
        object: Identifier[122,129] name="console"
        property: Identifier[130,133] name="log"
      arguments: UnaryExpression[134,154] prefix operator="delete"
        argument: SequenceExpression[142,153]
          expressions[0]: CallExpression[142,145]
            callee: Identifier[142,143] name="f"
          expressions[1]: UnaryExpression[147,153] prefix operator="void"
            argument: Literal[152,153] value=0 raw="0"
  body[3]: ExpressionStatement[157,190]
    expression: CallExpression[157,189]
      callee: MemberExpression[157,168]
        object: Identifier[157,164] name="console"
        property: Identifier[165,168] name="log"
      arguments: UnaryExpression[169,188] prefix operator="delete"
        argument: SequenceExpression[177,187]
          expressions[0]: CallExpression[177,180]
            callee: Identifier[177,178] name="f"
          expressions[1]: BinaryExpression[182,187] operator="/"
            left: Literal[182,183] value=1 raw="1"
            right: Literal[186,187] value=0 raw="0"
  body[4]: FunctionDeclaration[191,206]
    id: Identifier[200,201] name="m"
    body: BlockStatement[204,206]
  body[5]: ExpressionStatement[207,280]
    expression: CallExpression[207,279]
      callee: MemberExpression[207,218]
        object: Identifier[207,214] name="console"
        property: Identifier[215,218] name="log"
      arguments[0]: UnaryExpression[219,235] prefix operator="!"
        argument: UnaryExpression[220,235] prefix operator="delete"
          argument: SequenceExpression[228,234]
            expressions[0]: CallExpression[228,231]
              callee: Identifier[228,229] name="m"
            expressions[1]: Literal[233,234] value=1 raw="1"
      arguments[1]: UnaryExpression[237,259] prefix operator="typeof"
        argument: UnaryExpression[244,259] prefix operator="delete"
          argument: SequenceExpression[252,258]
            expressions[0]: CallExpression[252,255]
              callee: Identifier[252,253] name="m"
            expressions[1]: Literal[257,258] value=1 raw="1"
      arguments[2]: ArrayExpression[261,278]
        elements: UnaryExpression[262,277] prefix operator="delete"
          argument: SequenceExpression[270,276]
            expressions[0]: CallExpression[270,273]
              callee: Identifier[270,271] name="m"
            expressions[1]: Literal[275,276] value=0 raw="0"
  body[6]: FunctionDeclaration[281,296]
    id: Identifier[290,291] name="k"
    body: BlockStatement[294,296]
  body[7]: VariableDeclaration[297,333] kind="var"
    declarations: VariableDeclarator[301,332]
      id: Identifier[301,302] name="t"
      init: ConditionalExpression[305,332]
        test: UnaryExpression[305,320] prefix operator="delete"
          argument: SequenceExpression[313,319]
            expressions[0]: CallExpression[313,316]
              callee: Identifier[313,314] name="k"
            expressions[1]: Literal[318,319] value=1 raw="1"
        consequent: Literal[323,326] value="y" raw="\"y\""
        alternate: Literal[329,332] value="n" raw="\"n\""
  body[8]: ExpressionStatement[334,349]
    expression: CallExpression[334,348]
      callee: MemberExpression[334,345]
        object: Identifier[334,341] name="console"
        property: Identifier[342,345] name="log"
      arguments: Identifier[346,347] name="t"
  body[9]: FunctionDeclaration[387,422]
    id: Identifier[396,397] name="g"
    body: BlockStatement[400,422]
      body: ExpressionStatement[403,420]
        expression: CallExpression[403,419]
          callee: MemberExpression[403,414]
            object: Identifier[403,410] name="console"
            property: Identifier[411,414] name="log"
          arguments: Literal[415,418] value="g" raw="\"g\""
  body[10]: ExpressionStatement[423,452]
    expression: CallExpression[423,451]
      callee: MemberExpression[423,434]
        object: Identifier[423,430] name="console"
        property: Identifier[431,434] name="log"
      arguments: UnaryExpression[435,450] prefix operator="delete"
        argument: SequenceExpression[443,449]
          expressions[0]: CallExpression[443,446]
            callee: Identifier[443,444] name="g"
          expressions[1]: Literal[448,449] value=1 raw="1"
  body[11]: VariableDeclaration[453,472] kind="var"
    declarations: VariableDeclarator[457,471]
      id: Identifier[457,460] name="obj"
      init: ObjectExpression[463,471]
        properties: Property[465,469] kind="init"
          key: Identifier[465,466] name="p"
          value: Literal[468,469] value=1 raw="1"
  body[12]: FunctionDeclaration[473,488]
    id: Identifier[482,483] name="h"
    body: BlockStatement[486,488]
  body[13]: ExpressionStatement[489,527]
    expression: CallExpression[489,526]
      callee: MemberExpression[489,500]
        object: Identifier[489,496] name="console"
        property: Identifier[497,500] name="log"
      arguments[0]: UnaryExpression[501,520] prefix operator="delete"
        argument: MemberExpression[508,520]
          object: SequenceExpression[509,517]
            expressions[0]: CallExpression[509,512]
              callee: Identifier[509,510] name="h"
            expressions[1]: Identifier[514,517] name="obj"
          property: Identifier[519,520] name="p"
      arguments[1]: Identifier[522,525] name="obj"
```

## prints {"mode":"beautify"}: code

```
function f() {}
console.log(delete (f(), undefined));
console.log(delete (f(), void 0));
console.log(delete (f(), 1 / 0));
function m() {}
console.log(!delete (m(), 1), typeof delete (m(), 1), [delete (m(), 0)]);
function k() {}
var t = delete (k(), 1) ? "y" : "n";
console.log(t);
function g() {
  console.log("g");
}
console.log(delete (g(), 1));
var obj = { p: 1 };
function h() {}
console.log(delete (h(), obj).p, obj);
```

## prints {"mode":"minify"}: code

```
function f(){}console.log(delete(f(),undefined));console.log(delete(f(),void 0));console.log(delete(f(),1/0));function m(){}console.log(!delete(m(),1),typeof delete(m(),1),[delete(m(),0)]);function k(){}var t=delete(k(),1)?"y":"n";console.log(t);function g(){console.log("g")}console.log(delete(g(),1));var obj={p:1};function h(){}console.log(delete(h(),obj).p,obj);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(!0),console.log(!0),console.log(!0),console.log(!1,typeof!0,[!0]),console.log("y"),console.log((console.log("g"),!0));var obj={p:1};console.log(delete obj.p,obj);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){}console.log((f(),!0)),console.log((f(),!0)),console.log((f(),!0));function m(){}console.log(!delete(m(),1),typeof delete(m(),1),[(m(),!0)]);function k(){}var t=(k(),!0)?"y":"n";console.log(t);function g(){console.log("g")}console.log((g(),!0));var obj={p:1};function h(){}console.log(delete(h(),obj).p,obj);
```

## prints {"mode":"copy"}: code

```
// A `delete` folding to its value reads nothing its operand names.
function f() {}
console.log(delete (f(), undefined));
console.log(delete (f(), void 0));
console.log(delete (f(), 1 / 0));
function m() {}
console.log(!delete (m(), 1), typeof delete (m(), 1), [delete (m(), 0)]);
function k() {}
var t = delete (k(), 1) ? "y" : "n";
console.log(t);
// What runs, or a member, keeps it.
function g() {
	console.log("g");
}
console.log(delete (g(), 1));
var obj = { p: 1 };
function h() {}
console.log(delete (h(), obj).p, obj);

```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":false,"sourceType":"script"}: code

```
console.log(!0),console.log(!0),console.log(!0),console.log(!1,typeof!0,[!0]),console.log("y"),console.log((console.log("g"),!0));var obj={p:1};console.log(delete obj.p,obj);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"module":false,"sourceType":"script"}: code

```
console.log(!0),console.log(!0),console.log(!0),console.log(!1,typeof!0,[!0]),console.log("y"),console.log((console.log("g"),!0));var obj={p:1};console.log(delete obj.p,obj);
```
