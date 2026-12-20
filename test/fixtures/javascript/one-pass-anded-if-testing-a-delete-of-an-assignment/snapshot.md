## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] var[11,14] name[15,19] =[20,21] [[22,23] ][23,24] ;[24,25] function[26,34] name[35,38] ([38,39] name[39,40] ,[40,41] name[42,43] )[43,44] {[45,46] if[48,50] ([51,52] name[52,53] )[53,54] if[55,57] ([58,59] delete[59,65] ([66,67] name[67,68] =[69,70] num[71,72] )[72,73] )[73,74] name[75,79] .[79,80] name[80,84] ([84,85] string[85,88|86,87]="a" )[88,89] ;[89,90] if[92,94] ([95,96] name[96,97] )[97,98] if[99,101] ([102,103] name[103,104] )[104,105] if[106,108] ([109,110] delete[110,116] ([117,118] ([118,119] name[119,120] =[121,122] num[123,124] )[124,125] ,[125,126] name[127,128] )[128,129] )[129,130] name[131,135] .[135,136] name[136,140] ([140,141] string[141,144|142,143]="b" )[144,145] ;[145,146] if[148,150] ([151,152] delete[152,158] ([159,160] name[160,161] _=[162,164] num[165,166] )[166,167] )[167,168] if[169,171] ([172,173] name[173,174] )[174,175] name[176,180] .[180,181] name[181,185] ([185,186] string[186,189|187,188]="c" )[189,190] ;[190,191] return[193,199] name[200,201] ;[201,202] }[203,204] name[205,212] .[212,213] name[213,216] ([216,217] name[217,220] ([220,221] true[221,225] ,[225,226] true[227,231] )[231,232] ,[232,233] name[234,237] ([237,238] false[238,243] ,[243,244] true[245,249] )[249,250] ,[250,251] name[252,256] )[256,257] ;[257,258] end=259
```

## parses: tree

```
Program[0,259] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="b"
      init: Literal[8,9] value=1 raw="1"
  body[1]: VariableDeclaration[11,25] kind="var"
    declarations: VariableDeclarator[15,24]
      id: Identifier[15,19] name="seen"
      init: ArrayExpression[22,24]
  body[2]: FunctionDeclaration[26,204]
    id: Identifier[35,38] name="run"
    params[0]: Identifier[39,40] name="x"
    params[1]: Identifier[42,43] name="y"
    body: BlockStatement[45,204]
      body[0]: IfStatement[48,90]
        test: Identifier[52,53] name="x"
        consequent: IfStatement[55,90]
          test: UnaryExpression[59,73] prefix operator="delete"
            argument: AssignmentExpression[67,72] operator="="
              left: Identifier[67,68] name="b"
              right: Literal[71,72] value=0 raw="0"
          consequent: ExpressionStatement[75,90]
            expression: CallExpression[75,89]
              callee: MemberExpression[75,84]
                object: Identifier[75,79] name="seen"
                property: Identifier[80,84] name="push"
              arguments: Literal[85,88] value="a" raw="\"a\""
      body[1]: IfStatement[92,146]
        test: Identifier[96,97] name="x"
        consequent: IfStatement[99,146]
          test: Identifier[103,104] name="y"
          consequent: IfStatement[106,146]
            test: UnaryExpression[110,129] prefix operator="delete"
              argument: SequenceExpression[118,128]
                expressions[0]: AssignmentExpression[119,124] operator="="
                  left: Identifier[119,120] name="b"
                  right: Literal[123,124] value=2 raw="2"
                expressions[1]: Identifier[127,128] name="y"
            consequent: ExpressionStatement[131,146]
              expression: CallExpression[131,145]
                callee: MemberExpression[131,140]
                  object: Identifier[131,135] name="seen"
                  property: Identifier[136,140] name="push"
                arguments: Literal[141,144] value="b" raw="\"b\""
      body[2]: IfStatement[148,191]
        test: UnaryExpression[152,167] prefix operator="delete"
          argument: AssignmentExpression[160,166] operator="+="
            left: Identifier[160,161] name="b"
            right: Literal[165,166] value=3 raw="3"
        consequent: IfStatement[169,191]
          test: Identifier[173,174] name="x"
          consequent: ExpressionStatement[176,191]
            expression: CallExpression[176,190]
              callee: MemberExpression[176,185]
                object: Identifier[176,180] name="seen"
                property: Identifier[181,185] name="push"
              arguments: Literal[186,189] value="c" raw="\"c\""
      body[3]: ReturnStatement[193,202]
        argument: Identifier[200,201] name="b"
  body[3]: ExpressionStatement[205,258]
    expression: CallExpression[205,257]
      callee: MemberExpression[205,216]
        object: Identifier[205,212] name="console"
        property: Identifier[213,216] name="log"
      arguments[0]: CallExpression[217,232]
        callee: Identifier[217,220] name="run"
        arguments[0]: Literal[221,225] value=true raw="true"
        arguments[1]: Literal[227,231] value=true raw="true"
      arguments[1]: CallExpression[234,250]
        callee: Identifier[234,237] name="run"
        arguments[0]: Literal[238,243] value=false raw="false"
        arguments[1]: Literal[245,249] value=true raw="true"
      arguments[2]: Identifier[252,256] name="seen"
```

## prints {"mode":"beautify"}: code

```
var b = 1;
var seen = [];
function run(x, y) {
  if (x) if (delete (b = 0)) seen.push("a");
  if (x) if (y) if (delete (b = 2, y)) seen.push("b");
  if (delete (b += 3)) if (x) seen.push("c");
  return b;
}
console.log(run(true, true), run(false, true), seen);
```

## prints {"mode":"minify"}: code

```
var b=1;var seen=[];function run(x,y){if(x)if(delete(b=0))seen.push("a");if(x)if(y)if(delete(b=2,y))seen.push("b");if(delete(b+=3))if(x)seen.push("c");return b}console.log(run(true,true),run(false,true),seen);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var b=1,seen=[];function run(x,y){return x&&(b=0,!0)&&seen.push("a"),x&&y&&(b=2,!0)&&seen.push("b"),(b+=3,!0)&&x&&seen.push("c"),b}console.log(run(!0,!0),run(!1,!0),seen);
```

## prints {"mode":"copy"}: code

```
var b = 1;
var seen = [];
function run(x, y) {
	if (x) if (delete (b = 0)) seen.push("a");
	if (x) if (y) if (delete ((b = 2), y)) seen.push("b");
	if (delete (b += 3)) if (x) seen.push("c");
	return b;
}
console.log(run(true, true), run(false, true), seen);

```
