## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] name[25,26] )[26,27] {[28,29] name[30,33] .[33,34] name[34,38] ([38,39] name[39,40] )[40,41] ;[41,42] return[43,49] name[50,51] ;[51,52] }[53,54] comment[55,141|57,141|55,57]// for[142,145] ([146,147] var[147,150] name[151,152] =[153,154] num[155,156] ;[156,157] name[158,159] </>/<=/>=[160,161] num[162,163] ;[163,164] name[165,166] ++/--[166,168] )[168,169] {[170,171] if[173,175] ([176,177] name[177,178] )[178,179] for[180,183] ([184,185] var[185,188] name[189,190] =[191,192] num[193,194] ;[194,195] name[196,197] </>/<=/>=[198,199] num[200,201] ;[201,202] name[203,204] ++/--[204,206] )[206,207] if[208,210] ([211,212] name[212,213] ([213,214] num[214,215] )[215,216] ,[216,217] false[218,223] )[223,224] name[225,226] ([226,227] num[227,228] )[228,229] ;[229,230] else[231,235] string[236,245|237,244]="dropped" ;[245,246] else[248,252] name[253,254] ([254,255] num[255,256] )[256,257] ;[257,258] }[259,260] if[261,263] ([264,265] name[265,268] .[268,269] name[269,275] )[275,276] if[277,279] ([280,281] name[281,282] ([282,283] num[283,284] )[284,285] )[285,286] string[287,293|288,292]="kept" ;[293,294] else[295,299] string[300,309|301,308]="dropped" ;[309,310] else[311,315] name[316,317] ([317,318] num[318,319] )[319,320] ;[320,321] name[322,329] .[329,330] name[330,333] ([333,334] name[334,337] .[337,338] name[338,342] ([342,343] )[343,344] )[344,345] ;[345,346] end=347
```

## parses: tree

```
Program[0,347] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,54]
    id: Identifier[23,24] name="f"
    params: Identifier[25,26] name="v"
    body: BlockStatement[28,54]
      body[0]: ExpressionStatement[30,42]
        expression: CallExpression[30,41]
          callee: MemberExpression[30,38]
            object: Identifier[30,33] name="log"
            property: Identifier[34,38] name="push"
          arguments: Identifier[39,40] name="v"
      body[1]: ReturnStatement[43,52]
        argument: Identifier[50,51] name="v"
  body[2]: ForStatement[142,260]
    init: VariableDeclaration[147,156] kind="var"
      declarations: VariableDeclarator[151,156]
        id: Identifier[151,152] name="i"
        init: Literal[155,156] value=0 raw="0"
    test: BinaryExpression[158,163] operator="<"
      left: Identifier[158,159] name="i"
      right: Literal[162,163] value=2 raw="2"
    update: UpdateExpression[165,168] operator="++"
      argument: Identifier[165,166] name="i"
    body: BlockStatement[170,260]
      body: IfStatement[173,258]
        test: Identifier[177,178] name="i"
        consequent: ForStatement[180,246]
          init: VariableDeclaration[185,194] kind="var"
            declarations: VariableDeclarator[189,194]
              id: Identifier[189,190] name="j"
              init: Literal[193,194] value=0 raw="0"
          test: BinaryExpression[196,201] operator="<"
            left: Identifier[196,197] name="j"
            right: Literal[200,201] value=1 raw="1"
          update: UpdateExpression[203,206] operator="++"
            argument: Identifier[203,204] name="j"
          body: IfStatement[208,246]
            test: SequenceExpression[212,223]
              expressions[0]: CallExpression[212,216]
                callee: Identifier[212,213] name="f"
                arguments: Literal[214,215] value=1 raw="1"
              expressions[1]: Literal[218,223] value=false raw="false"
            consequent: ExpressionStatement[225,230]
              expression: CallExpression[225,229]
                callee: Identifier[225,226] name="f"
                arguments: Literal[227,228] value=2 raw="2"
            alternate: ExpressionStatement[236,246]
              expression: Literal[236,245] value="dropped" raw="\"dropped\""
        alternate: ExpressionStatement[253,258]
          expression: CallExpression[253,257]
            callee: Identifier[253,254] name="f"
            arguments: Literal[255,256] value=3 raw="3"
  body[3]: IfStatement[261,321]
    test: MemberExpression[265,275]
      object: Identifier[265,268] name="log"
      property: Identifier[269,275] name="length"
    consequent: IfStatement[277,310]
      test: CallExpression[281,285]
        callee: Identifier[281,282] name="f"
        arguments: Literal[283,284] value=4 raw="4"
      consequent: ExpressionStatement[287,294]
        expression: Literal[287,293] value="kept" raw="\"kept\""
      alternate: ExpressionStatement[300,310]
        expression: Literal[300,309] value="dropped" raw="\"dropped\""
    alternate: ExpressionStatement[316,321]
      expression: CallExpression[316,320]
        callee: Identifier[316,317] name="f"
        arguments: Literal[318,319] value=5 raw="5"
  body[4]: ExpressionStatement[322,346]
    expression: CallExpression[322,345]
      callee: MemberExpression[322,333]
        object: Identifier[322,329] name="console"
        property: Identifier[330,333] name="log"
      arguments: CallExpression[334,344]
        callee: MemberExpression[334,342]
          object: Identifier[334,337] name="log"
          property: Identifier[338,342] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function f(v) {
  log.push(v);
  return v;
}
for (var i = 0; i < 2; i++) {
  if (i) for (var j = 0; j < 1; j++) if (f(1), false) f(
    2
  ); else "dropped"; else f(3);
}
if (log.length) if (f(4)) "kept"; else "dropped"; else f(5);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function f(v){log.push(v);return v}for(var i=0;i<2;i++){if(i)for(var j=0;j<1;j++)if(f(1),false)f(2);else"dropped";else f(3)}if(log.length)if(f(4))"kept";else"dropped";else f(5);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function f(v){return log.push(v),v}for(var i=0;i<2;i++)if(i)for(var j=0;j<1;j++)f(1);else f(3);log.length?f(4):f(5),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function f(v) { log.push(v); return v; }
// An `if` printing its test alone takes no `else` after it: the body keeps no braces.
for (var i = 0; i < 2; i++) {
	if (i) for (var j = 0; j < 1; j++) if (f(1), false) f(2); else "dropped";
	else f(3);
}
if (log.length) if (f(4)) "kept"; else "dropped"; else f(5);
console.log(log.join());

```
