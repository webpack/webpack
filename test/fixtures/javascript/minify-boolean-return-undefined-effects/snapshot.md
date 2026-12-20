## tokenizes: tokens

```
var[0,3] name[4,10] =[10,11] [[11,12] ][12,13] ;[13,14] function[15,23] name[24,25] ([25,26] name[26,27] )[27,28] {[28,29] return[29,35] name[36,37] ?[38,39] true[40,44] :[45,46] void[47,51] name[52,58] .[58,59] name[59,63] ([63,64] string[64,71|65,70]="false" )[71,72] ;[72,73] }[73,74] for[75,78] ([78,79] var[79,82] name[83,84] name[85,87] [[88,89] num[89,90] ,[90,91] num[91,92] ,[92,93] {[93,94] }[94,95] ,[95,96] false[96,101] ][101,102] )[102,103] name[103,110] .[110,111] name[111,114] ([114,115] name[115,116] ([116,117] name[117,118] )[118,119] )[119,120] ;[120,121] name[122,129] .[129,130] name[130,133] ([133,134] name[134,140] .[140,141] name[141,145] ([145,146] string[146,149|147,148]="|" )[149,150] )[150,151] ;[151,152] end=153
```

## parses: tree

```
Program[0,153] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,10] name="events"
      init: ArrayExpression[11,13]
  body[1]: FunctionDeclaration[15,74]
    id: Identifier[24,25] name="f"
    params: Identifier[26,27] name="x"
    body: BlockStatement[28,74]
      body: ReturnStatement[29,73]
        argument: ConditionalExpression[36,72]
          test: Identifier[36,37] name="x"
          consequent: Literal[40,44] value=true raw="true"
          alternate: UnaryExpression[47,72] prefix operator="void"
            argument: CallExpression[52,72]
              callee: MemberExpression[52,63]
                object: Identifier[52,58] name="events"
                property: Identifier[59,63] name="push"
              arguments: Literal[64,71] value="false" raw="\"false\""
  body[2]: ForOfStatement[75,121]
    left: VariableDeclaration[79,84] kind="var"
      declarations: VariableDeclarator[83,84]
        id: Identifier[83,84] name="x"
    right: ArrayExpression[88,102]
      elements[0]: Literal[89,90] value=0 raw="0"
      elements[1]: Literal[91,92] value=1 raw="1"
      elements[2]: ObjectExpression[93,95]
      elements[3]: Literal[96,101] value=false raw="false"
    body: ExpressionStatement[103,121]
      expression: CallExpression[103,120]
        callee: MemberExpression[103,114]
          object: Identifier[103,110] name="console"
          property: Identifier[111,114] name="log"
        arguments: CallExpression[115,119]
          callee: Identifier[115,116] name="f"
          arguments: Identifier[117,118] name="x"
  body[3]: ExpressionStatement[122,152]
    expression: CallExpression[122,151]
      callee: MemberExpression[122,133]
        object: Identifier[122,129] name="console"
        property: Identifier[130,133] name="log"
      arguments: CallExpression[134,150]
        callee: MemberExpression[134,145]
          object: Identifier[134,140] name="events"
          property: Identifier[141,145] name="join"
        arguments: Literal[146,149] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
var events = [];
function f(x) {
  return x ? true : void events.push("false");
}
for (var x of [0, 1, {}, false]) console.log(f(x));
console.log(events.join("|"));
```

## prints {"mode":"minify"}: code

```
var events=[];function f(x){return x?true:void events.push("false")}for(var x of[0,1,{},false])console.log(f(x));console.log(events.join("|"));
```

## prints {"compress":{"defaults":false,"booleans":true,"comparisons":true,"conditionals":true,"dead_code":true,"evaluate":true,"if_return":true,"sequences":true,"side_effects":true,"unused":true},"mangle":false,"mode":"minify"}: code

```
var events=[];function f(x){return x?!0:void events.push("false")}for(var x of[0,1,{},!1])console.log(f(x));console.log(events.join("|"));
```

## prints {"mode":"copy"}: code

```
var events=[];
function f(x){return x ? true : void events.push("false");}
for(var x of [0,1,{},false])console.log(f(x));
console.log(events.join("|"));

```
