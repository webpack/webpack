## tokenizes: tokens

```
name[0,3] name[4,8] =[8,9] [[9,10] ][10,11] ;[11,12] const[12,17] name[18,22] =[22,23] name[23,24] =>[24,26] ([26,27] name[27,31] .[31,32] name[32,36] ([36,37] name[37,38] )[38,39] ,[39,40] name[40,41] )[41,42] ,[42,43] name[43,44] =[44,45] ([45,46] name[46,47] ,[47,48] name[48,49] ,[49,50] name[50,51] )[51,52] =>[52,54] {[54,55] name[55,56] =[56,57] name[57,58] ;[58,59] return[59,65] name[66,67] ||[67,69] name[69,70] }[70,71] ;[71,72] name[72,82] .[82,83] name[83,89] =[89,90] [[90,91] name[91,92] ([92,93] name[93,97] ([97,98] string[98,101|99,100]="a" )[101,102] )[102,103] ,[103,104] name[104,105] ([105,106] name[106,110] ([110,111] string[111,114|112,113]="b" )[114,115] )[115,116] ,[116,117] name[117,121] ][121,122] ;[122,123] name[124,131] .[131,132] name[132,135] ([135,136] name[136,140] .[140,141] name[141,150] ([150,151] name[151,161] .[161,162] name[162,168] ,[168,169] ([170,171] name[171,174] ,[174,175] name[176,181] )[181,182] =>[183,185] typeof[186,192] name[193,198] ==/!=/===/!==[199,202] string[203,211|204,210]="number" ?[212,213] name[214,220] .[220,221] name[221,223] ([223,224] name[224,229] ,[229,230] +/-[231,232] num[232,233] )[233,234] ?[235,236] string[237,241|238,240]="-0" :[242,243] name[244,250] ([250,251] name[251,256] )[256,257] :[258,259] name[260,265] )[265,266] )[266,267] ;[267,268] end=269
```

## parses: tree

```
Program[0,269] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="let"
    declarations: VariableDeclarator[4,11]
      id: Identifier[4,8] name="seen"
      init: ArrayExpression[9,11]
  body[1]: VariableDeclaration[12,72] kind="const"
    declarations[0]: VariableDeclarator[18,42]
      id: Identifier[18,22] name="mark"
      init: ArrowFunctionExpression[23,42] expression
        params: Identifier[23,24] name="x"
        body: SequenceExpression[27,41]
          expressions[0]: CallExpression[27,39]
            callee: MemberExpression[27,36]
              object: Identifier[27,31] name="seen"
              property: Identifier[32,36] name="push"
            arguments: Identifier[37,38] name="x"
          expressions[1]: Identifier[40,41] name="x"
    declarations[1]: VariableDeclarator[43,71]
      id: Identifier[43,44] name="f"
      init: ArrowFunctionExpression[45,71]
        params[0]: Identifier[46,47] name="t"
        params[1]: Identifier[48,49] name="e"
        params[2]: Identifier[50,51] name="n"
        body: BlockStatement[54,71]
          body[0]: ExpressionStatement[55,59]
            expression: AssignmentExpression[55,58] operator="="
              left: Identifier[55,56] name="n"
              right: Identifier[57,58] name="t"
          body[1]: ReturnStatement[59,70]
            argument: LogicalExpression[66,70] operator="||"
              left: Identifier[66,67] name="e"
              right: Identifier[69,70] name="n"
  body[2]: ExpressionStatement[72,123]
    expression: AssignmentExpression[72,122] operator="="
      left: MemberExpression[72,89]
        object: Identifier[72,82] name="globalThis"
        property: Identifier[83,89] name="result"
      right: ArrayExpression[90,122]
        elements[0]: CallExpression[91,103]
          callee: Identifier[91,92] name="f"
          arguments: CallExpression[93,102]
            callee: Identifier[93,97] name="mark"
            arguments: Literal[98,101] value="a" raw="\"a\""
        elements[1]: CallExpression[104,116]
          callee: Identifier[104,105] name="f"
          arguments: CallExpression[106,115]
            callee: Identifier[106,110] name="mark"
            arguments: Literal[111,114] value="b" raw="\"b\""
        elements[2]: Identifier[117,121] name="seen"
  body[3]: ExpressionStatement[124,268]
    expression: CallExpression[124,267]
      callee: MemberExpression[124,135]
        object: Identifier[124,131] name="console"
        property: Identifier[132,135] name="log"
      arguments: CallExpression[136,266]
        callee: MemberExpression[136,150]
          object: Identifier[136,140] name="JSON"
          property: Identifier[141,150] name="stringify"
        arguments[0]: MemberExpression[151,168]
          object: Identifier[151,161] name="globalThis"
          property: Identifier[162,168] name="result"
        arguments[1]: ArrowFunctionExpression[170,265] expression
          params[0]: Identifier[171,174] name="key"
          params[1]: Identifier[176,181] name="value"
          body: ConditionalExpression[186,265]
            test: BinaryExpression[186,211] operator="==="
              left: UnaryExpression[186,198] prefix operator="typeof"
                argument: Identifier[193,198] name="value"
              right: Literal[203,211] value="number" raw="\"number\""
            consequent: ConditionalExpression[214,257]
              test: CallExpression[214,234]
                callee: MemberExpression[214,223]
                  object: Identifier[214,220] name="Object"
                  property: Identifier[221,223] name="is"
                arguments[0]: Identifier[224,229] name="value"
                arguments[1]: UnaryExpression[231,233] prefix operator="-"
                  argument: Literal[232,233] value=0 raw="0"
              consequent: Literal[237,241] value="-0" raw="\"-0\""
              alternate: CallExpression[244,257]
                callee: Identifier[244,250] name="String"
                arguments: Identifier[251,256] name="value"
            alternate: Identifier[260,265] name="value"
```

## prints {"mode":"beautify"}: code

```
let seen = [];
const mark = x => (seen.push(x), x),
f =
  (t, e, n) => {
    n = t;
    return e || n;
  };
globalThis.result = [f(mark("a")), f(mark("b")), seen];
console.log(
  JSON.stringify(
    globalThis.result,
    (key, value) => typeof value === "number" ? Object.is(
      value,
      -0
    ) ? "-0" : String(value) : value
  )
);
```

## prints {"mode":"minify"}: code

```
let seen=[];const mark=x=>(seen.push(x),x),f=(t,e,n)=>{n=t;return e||n};globalThis.result=[f(mark("a")),f(mark("b")),seen];console.log(JSON.stringify(globalThis.result,(key,value)=>typeof value==="number"?Object.is(value,-0)?"-0":String(value):value));
```

## prints {"compress":{"toplevel":true},"mangle":false,"mode":"minify","module":false,"ecma":2020}: code

```
let seen=[],mark=x=>(seen.push(x),x),f=(t,e,n)=>e||t;globalThis.result=[f(mark(`a`)),f(mark(`b`)),seen],console.log(JSON.stringify(globalThis.result,(key,value)=>`number`==typeof value?Object.is(value,-0)?`-0`:String(value):value));
```

## prints {"mode":"copy"}: code

```
let seen=[];const mark=x=>(seen.push(x),x),f=(t,e,n)=>{n=t;return e||n};globalThis.result=[f(mark("a")),f(mark("b")),seen];
console.log(JSON.stringify(globalThis.result, (key, value) => typeof value === "number" ? Object.is(value, -0) ? "-0" : String(value) : value));

```
