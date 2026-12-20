## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] return[15,21] name[22,23] ==/!=/===/!==[24,27] name[28,37] ?[38,39] name[40,49] .[49,50] name[50,51] :[52,53] typeof[54,60] name[61,70] }[71,72] function[73,81] name[82,83] ([83,84] name[84,93] )[93,94] {[95,96] return[97,103] name[104,113] }[114,115] name[116,117] =[118,119] {[120,121] name[122,131] :[131,132] num[133,134] }[135,136] ;[136,137] name[138,139] =[140,141] name[142,143] .[143,144] name[144,153] ;[153,154] name[155,156] =[157,158] [[159,160] name[160,169] ][169,170] end=170
```

## parses: tree

```
Program[0,170] sourceType="module"
  body[0]: FunctionDeclaration[0,72]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,72]
      body: ReturnStatement[15,70]
        argument: ConditionalExpression[22,70]
          test: BinaryExpression[22,37] operator="==="
            left: Identifier[22,23] name="a"
            right: Identifier[28,37] name="undefined"
          consequent: MemberExpression[40,51]
            object: Identifier[40,49] name="undefined"
            property: Identifier[50,51] name="x"
          alternate: UnaryExpression[54,70] prefix operator="typeof"
            argument: Identifier[61,70] name="undefined"
  body[1]: FunctionDeclaration[73,115]
    id: Identifier[82,83] name="g"
    params: Identifier[84,93] name="undefined"
    body: BlockStatement[95,115]
      body: ReturnStatement[97,113]
        argument: Identifier[104,113] name="undefined"
  body[2]: ExpressionStatement[116,137]
    expression: AssignmentExpression[116,136] operator="="
      left: Identifier[116,117] name="y"
      right: ObjectExpression[120,136]
        properties: Property[122,134] kind="init"
          key: Identifier[122,131] name="undefined"
          value: Literal[133,134] value=1 raw="1"
  body[3]: ExpressionStatement[138,154]
    expression: AssignmentExpression[138,153] operator="="
      left: Identifier[138,139] name="z"
      right: MemberExpression[142,153]
        object: Identifier[142,143] name="o"
        property: Identifier[144,153] name="undefined"
  body[4]: ExpressionStatement[155,170]
    expression: AssignmentExpression[155,170] operator="="
      left: Identifier[155,156] name="w"
      right: ArrayExpression[159,170]
        elements: Identifier[160,169] name="undefined"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  return a === undefined ? undefined.x : typeof undefined;
}
function g(undefined) {
  return undefined;
}
y = { undefined: 1 };
z = o.undefined;
w = [undefined];
```

## prints {"mode":"minify"}: code

```
function f(a){return a===undefined?undefined.x:typeof undefined}function g(undefined){return undefined}y={undefined:1};z=o.undefined;w=[undefined];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n){return n===void 0?(void 0).x:"undefined"}function g(n){return n}y={undefined:1},z=o.undefined,w=[void 0];
```

## prints {"mode":"copy"}: code

```
function f(a){ return a === undefined ? undefined.x : typeof undefined } function g(undefined) { return undefined } y = { undefined: 1 }; z = o.undefined; w = [undefined]
```
