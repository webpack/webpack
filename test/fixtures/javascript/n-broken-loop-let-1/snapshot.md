## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] name[25,26] )[26,27] {[28,29] name[30,33] .[33,34] name[34,38] ([38,39] name[39,40] )[40,41] ;[41,42] return[43,49] name[50,51] ;[51,52] }[53,54] const[55,60] name[61,62] =[63,64] num[65,66] ;[66,67] comment[68,136|70,136|68,70]// for[137,140] ([141,142] const[142,147] name[148,149] =[150,151] num[152,153] ;[153,154] name[155,156] </>/<=/>=[157,158] num[159,160] ;[160,161] name[162,163] ([163,164] num[164,165] )[165,166] )[166,167] break[168,173] ;[173,174] if[175,177] ([178,179] name[179,182] .[182,183] name[183,189] )[189,190] for[191,194] ([195,196] name[196,199] name[200,201] =[202,203] num[204,205] ;[205,206] ;[207,208] )[209,210] break[211,216] ;[216,217] else[218,222] name[223,224] ([224,225] num[225,226] )[226,227] ;[227,228] comment[229,289|231,289|229,231]// for[290,293] ([294,295] name[295,298] name[299,300] =[301,302] name[303,304] ([304,305] num[305,306] )[306,307] ;[307,308] ;[309,310] )[311,312] break[313,318] ;[318,319] name[320,327] .[327,328] name[328,331] ([331,332] name[332,335] .[335,336] name[336,340] ([340,341] )[341,342] ,[342,343] name[344,345] )[345,346] ;[346,347] end=348
```

## parses: tree

```
Program[0,348] sourceType="module"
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
  body[2]: VariableDeclaration[55,67] kind="const"
    declarations: VariableDeclarator[61,66]
      id: Identifier[61,62] name="a"
      init: Literal[65,66] value=9 raw="9"
  body[3]: ForStatement[137,174]
    init: VariableDeclaration[142,153] kind="const"
      declarations: VariableDeclarator[148,153]
        id: Identifier[148,149] name="a"
        init: Literal[152,153] value=1 raw="1"
    test: BinaryExpression[155,160] operator="<"
      left: Identifier[155,156] name="a"
      right: Literal[159,160] value=3 raw="3"
    update: CallExpression[162,166]
      callee: Identifier[162,163] name="f"
      arguments: Literal[164,165] value=0 raw="0"
    body: BreakStatement[168,174]
  body[4]: IfStatement[175,228]
    test: MemberExpression[179,189]
      object: Identifier[179,182] name="log"
      property: Identifier[183,189] name="length"
    consequent: ForStatement[191,217]
      init: VariableDeclaration[196,205] kind="let"
        declarations: VariableDeclarator[200,205]
          id: Identifier[200,201] name="b"
          init: Literal[204,205] value=1 raw="1"
      body: BreakStatement[211,217]
    alternate: ExpressionStatement[223,228]
      expression: CallExpression[223,227]
        callee: Identifier[223,224] name="f"
        arguments: Literal[225,226] value=1 raw="1"
  body[5]: ForStatement[290,319]
    init: VariableDeclaration[295,307] kind="let"
      declarations: VariableDeclarator[299,307]
        id: Identifier[299,300] name="c"
        init: CallExpression[303,307]
          callee: Identifier[303,304] name="f"
          arguments: Literal[305,306] value=2 raw="2"
    body: BreakStatement[313,319]
  body[6]: ExpressionStatement[320,347]
    expression: CallExpression[320,346]
      callee: MemberExpression[320,331]
        object: Identifier[320,327] name="console"
        property: Identifier[328,331] name="log"
      arguments[0]: CallExpression[332,342]
        callee: MemberExpression[332,340]
          object: Identifier[332,335] name="log"
          property: Identifier[336,340] name="join"
      arguments[1]: Identifier[344,345] name="a"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function f(v) {
  log.push(v);
  return v;
}
const a = 9;
for (const a = 1; a < 3; f(0)) break;
if (log.length) for (let b = 1; ;) break; else f(1);
for (let c = f(2); ;) break;
console.log(log.join(), a);
```

## prints {"mode":"minify"}: code

```
var log=[];function f(v){log.push(v);return v}const a=9;for(const a=1;a<3;f(0))break;if(log.length)for(let b=1;;)break;else f(1);for(let c=f(2);;)break;console.log(log.join(),a);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function f(v){return log.push(v),v}const a=9;if(log.length);else f(1);{let c=f(2)}console.log(log.join(),9);
```

## prints {"mode":"copy"}: code

```
var log = [];
function f(v) { log.push(v); return v; }
const a = 9;
// A loop leaving at once sets the names it scopes for none to read.
for (const a = 1; a < 3; f(0)) break;
if (log.length) for (let b = 1; ; ) break;
else f(1);
// A value running something runs, the names kept in braces.
for (let c = f(2); ; ) break;
console.log(log.join(), a);

```
