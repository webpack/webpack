## tokenizes: tokens

```
var[0,3] name[4,5] ,[5,6] name[6,10] =[10,11] [[11,12] ][12,13] ;[13,14] function[14,22] name[23,27] ([27,28] )[28,29] {[29,30] name[30,34] ([34,35] string[35,37|36,36]="" )[37,38] ;[38,39] throw[39,44] name[45,50] ([50,51] string[51,57|52,56]="stop" )[57,58] }[58,59] try[59,62] {[62,63] ([63,64] name[64,65] =[65,66] name[66,70] ([70,71] )[71,72] )[72,73] ==/!=/===/!==[73,75] null[75,79] ||[79,81] name[81,85] .[85,86] name[86,90] ([90,91] string[91,96|92,95]="bad" )[96,97] }[97,98] catch[98,103] ([103,104] name[104,109] )[109,110] {[110,111] name[111,115] .[115,116] name[116,120] ([120,121] name[121,126] .[126,127] name[127,134] )[134,135] }[135,136] name[136,143] .[143,144] name[144,147] ([147,148] name[148,152] .[152,153] name[153,162] ([162,163] name[163,167] )[167,168] )[168,169] ;[169,170] end=171
```

## parses: tree

```
Program[0,171] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations[0]: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
    declarations[1]: VariableDeclarator[6,13]
      id: Identifier[6,10] name="seen"
      init: ArrayExpression[11,13]
  body[1]: FunctionDeclaration[14,59]
    id: Identifier[23,27] name="fail"
    body: BlockStatement[29,59]
      body[0]: ExpressionStatement[30,39]
        expression: CallExpression[30,38]
          callee: Identifier[30,34] name="eval"
          arguments: Literal[35,37] raw="\"\""
      body[1]: ThrowStatement[39,58]
        argument: CallExpression[45,58]
          callee: Identifier[45,50] name="Error"
          arguments: Literal[51,57] value="stop" raw="\"stop\""
  body[2]: TryStatement[59,136]
    block: BlockStatement[62,98]
      body: ExpressionStatement[63,97]
        expression: LogicalExpression[63,97] operator="||"
          left: BinaryExpression[63,79] operator="!="
            left: AssignmentExpression[64,72] operator="="
              left: Identifier[64,65] name="a"
              right: CallExpression[66,72]
                callee: Identifier[66,70] name="fail"
            right: Literal[75,79] raw="null"
          right: CallExpression[81,97]
            callee: MemberExpression[81,90]
              object: Identifier[81,85] name="seen"
              property: Identifier[86,90] name="push"
            arguments: Literal[91,96] value="bad" raw="\"bad\""
    handler: CatchClause[98,136]
      param: Identifier[104,109] name="error"
      body: BlockStatement[110,136]
        body: ExpressionStatement[111,135]
          expression: CallExpression[111,135]
            callee: MemberExpression[111,120]
              object: Identifier[111,115] name="seen"
              property: Identifier[116,120] name="push"
            arguments: MemberExpression[121,134]
              object: Identifier[121,126] name="error"
              property: Identifier[127,134] name="message"
  body[3]: ExpressionStatement[136,170]
    expression: CallExpression[136,169]
      callee: MemberExpression[136,147]
        object: Identifier[136,143] name="console"
        property: Identifier[144,147] name="log"
      arguments: CallExpression[148,168]
        callee: MemberExpression[148,162]
          object: Identifier[148,152] name="JSON"
          property: Identifier[153,162] name="stringify"
        arguments: Identifier[163,167] name="seen"
```

## prints {"mode":"beautify"}: code

```
var a, seen = [];
function fail() {
  eval("");
  throw Error("stop");
}
try {
  (a = fail()) != null || seen.push("bad");
} catch (error) {
  seen.push(error.message);
}
console.log(JSON.stringify(seen));
```

## prints {"mode":"minify"}: code

```
var a,seen=[];function fail(){eval("");throw Error("stop")}try{(a=fail())!=null||seen.push("bad")}catch(error){seen.push(error.message)}console.log(JSON.stringify(seen));
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":false,"ecma":2020}: code

```
var a,seen=[];function fail(){eval(``);throw Error(`stop`)}try{(a=fail())??seen.push(`bad`)}catch(error){seen.push(error.message)}console.log(JSON.stringify(seen));
```

## prints {"mode":"copy"}: code

```
var a,seen=[];function fail(){eval("");throw Error("stop")}try{(a=fail())!=null||seen.push("bad")}catch(error){seen.push(error.message)}console.log(JSON.stringify(seen));

```
