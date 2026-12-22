## tokenizes: tokens

```
comment[0,44|2,44|0,2]// function[45,53] name[54,55] ([55,56] name[56,57] )[57,58] {[59,60] var[62,65] name[66,67] ,[67,68] name[69,70] ;[70,71] return[73,79] !/~[80,81] ([81,82] ([82,83] name[83,84] =[85,86] ([87,88] name[88,89] =[90,91] name[92,93] .[93,94] name[94,95] )[95,96] .[96,97] name[97,98] )[98,99] ==/!=/===/!==[100,103] null[104,108] &&[109,111] name[112,113] ==/!=/===/!==[114,117] void[118,122] num[123,124] &&[125,127] name[128,129] .[129,130] name[130,134] ([134,135] name[135,136] )[136,137] )[137,138] ||[139,141] name[142,143] .[143,144] name[144,145] ;[145,146] }[147,148] name[150,157] .[157,158] name[158,161] ([161,162] name[162,163] ([163,164] {[164,165] name[166,167] :[167,168] {[169,170] }[170,171] ,[171,172] name[173,174] :[174,175] false[176,181] }[182,183] )[183,184] ,[184,185] name[186,187] ([187,188] {[188,189] name[190,191] :[191,192] {[193,194] name[195,196] :[196,197] ([198,199] )[199,200] =>[201,203] true[204,208] }[209,210] ,[210,211] name[212,213] :[213,214] false[215,220] }[221,222] )[222,223] )[223,224] ;[224,225] end=226
```

## parses: tree

```
Program[0,226] sourceType="module"
  body[0]: FunctionDeclaration[45,148]
    id: Identifier[54,55] name="f"
    params: Identifier[56,57] name="r"
    body: BlockStatement[59,148]
      body[0]: VariableDeclaration[62,71] kind="var"
        declarations[0]: VariableDeclarator[66,67]
          id: Identifier[66,67] name="n"
        declarations[1]: VariableDeclarator[69,70]
          id: Identifier[69,70] name="o"
      body[1]: ReturnStatement[73,146]
        argument: LogicalExpression[80,145] operator="||"
          left: UnaryExpression[80,138] prefix operator="!"
            argument: LogicalExpression[82,137] operator="&&"
              left: LogicalExpression[82,124] operator="&&"
                left: BinaryExpression[82,108] operator="!=="
                  left: AssignmentExpression[83,98] operator="="
                    left: Identifier[83,84] name="n"
                    right: MemberExpression[87,98]
                      object: AssignmentExpression[88,95] operator="="
                        left: Identifier[88,89] name="o"
                        right: MemberExpression[92,95]
                          object: Identifier[92,93] name="r"
                          property: Identifier[94,95] name="t"
                      property: Identifier[97,98] name="h"
                  right: Literal[104,108] raw="null"
                right: BinaryExpression[112,124] operator="!=="
                  left: Identifier[112,113] name="n"
                  right: UnaryExpression[118,124] prefix operator="void"
                    argument: Literal[123,124] value=0 raw="0"
              right: CallExpression[128,137]
                callee: MemberExpression[128,134]
                  object: Identifier[128,129] name="n"
                  property: Identifier[130,134] name="call"
                arguments: Identifier[135,136] name="o"
          right: MemberExpression[142,145]
            object: Identifier[142,143] name="r"
            property: Identifier[144,145] name="x"
  body[1]: ExpressionStatement[150,225]
    expression: CallExpression[150,224]
      callee: MemberExpression[150,161]
        object: Identifier[150,157] name="console"
        property: Identifier[158,161] name="log"
      arguments[0]: CallExpression[162,184]
        callee: Identifier[162,163] name="f"
        arguments: ObjectExpression[164,183]
          properties[0]: Property[166,171] kind="init"
            key: Identifier[166,167] name="t"
            value: ObjectExpression[169,171]
          properties[1]: Property[173,181] kind="init"
            key: Identifier[173,174] name="x"
            value: Literal[176,181] value=false raw="false"
      arguments[1]: CallExpression[186,223]
        callee: Identifier[186,187] name="f"
        arguments: ObjectExpression[188,222]
          properties[0]: Property[190,210] kind="init"
            key: Identifier[190,191] name="t"
            value: ObjectExpression[193,210]
              properties: Property[195,208] kind="init"
                key: Identifier[195,196] name="h"
                value: ArrowFunctionExpression[198,208] expression
                  body: Literal[204,208] value=true raw="true"
          properties[1]: Property[212,220] kind="init"
            key: Identifier[212,213] name="x"
            value: Literal[215,220] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
function f(r) {
  var n, o;
  return !((n = (o = r.t).h) !== null && n !== void 0 && n.call(o)) || r.x;
}

console.log(f({ t: {}, x: false }), f({ t: { h: () => true }, x: false }));
```

## prints {"mode":"minify"}: code

```
function f(r){var n,o;return!((n=(o=r.t).h)!==null&&n!==void 0&&n.call(o))||r.x}console.log(f({t:{},x:false}),f({t:{h:()=>true},x:false}));
```

## prints {"mode":"minify","compress":{"ecma":2020},"mangle":false,"ecma":2020}: code

```
function f(r){var n,o;return(n=(o=r.t).h)===null||n===void 0||!n.call(o)||r.x}console.log(f({t:{},x:!1}),f({t:{h:()=>!0},x:!1}));
```

## prints {"mode":"minify","compress":{"ecma":2020},"mangle":{},"ecma":2020}: code

```
function f(l){var f,t;return(f=(t=l.t).h)===null||f===void 0||!f.call(t)||l.x}console.log(f({t:{},x:!1}),f({t:{h:()=>!0},x:!1}));
```

## prints {"mode":"copy"}: code

```
// What Babel emits for `!r.t.h?.() || r.x`.
function f(r) {
	var n, o;
	return !((n = (o = r.t).h) !== null && n !== void 0 && n.call(o)) || r.x;
}

console.log(f({ t: {}, x: false }), f({ t: { h: () => true }, x: false }));

```
