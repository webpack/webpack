## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,23] )[23,24] {[25,26] var[28,31] name[32,37] =[38,39] name[40,46] .[46,47] name[47,48] ,[48,49] name[52,58] =[59,60] name[61,66] ==/!=/===/!==[67,69] null[70,74] ?[75,76] name[77,82] .[82,83] name[83,84] :[85,86] void[87,91] num[92,93] ;[93,94] return[96,102] name[103,109] ;[109,110] }[111,112] name[113,120] .[120,121] name[121,124] ([124,125] name[125,132] ([132,133] {[133,134] name[135,136] :[136,137] {[138,139] name[140,141] :[141,142] num[143,144] }[145,146] }[147,148] )[148,149] ,[149,150] name[151,158] ([158,159] {[159,160] name[161,162] :[162,163] null[164,168] }[169,170] )[170,171] ,[171,172] name[173,180] ([180,181] {[181,182] }[182,183] )[183,184] )[184,185] ;[185,186] end=187
```

## parses: tree

```
Program[0,187] sourceType="module"
  body[0]: FunctionDeclaration[0,112]
    id: Identifier[9,16] name="chained"
    params: Identifier[17,23] name="target"
    body: BlockStatement[25,112]
      body[0]: VariableDeclaration[28,94] kind="var"
        declarations[0]: VariableDeclarator[32,48]
          id: Identifier[32,37] name="value"
          init: MemberExpression[40,48]
            object: Identifier[40,46] name="target"
            property: Identifier[47,48] name="x"
        declarations[1]: VariableDeclarator[52,93]
          id: Identifier[52,58] name="member"
          init: ConditionalExpression[61,93]
            test: BinaryExpression[61,74] operator="!="
              left: Identifier[61,66] name="value"
              right: Literal[70,74] raw="null"
            consequent: MemberExpression[77,84]
              object: Identifier[77,82] name="value"
              property: Identifier[83,84] name="y"
            alternate: UnaryExpression[87,93] prefix operator="void"
              argument: Literal[92,93] value=0 raw="0"
      body[1]: ReturnStatement[96,110]
        argument: Identifier[103,109] name="member"
  body[1]: ExpressionStatement[113,186]
    expression: CallExpression[113,185]
      callee: MemberExpression[113,124]
        object: Identifier[113,120] name="console"
        property: Identifier[121,124] name="log"
      arguments[0]: CallExpression[125,149]
        callee: Identifier[125,132] name="chained"
        arguments: ObjectExpression[133,148]
          properties: Property[135,146] kind="init"
            key: Identifier[135,136] name="x"
            value: ObjectExpression[138,146]
              properties: Property[140,144] kind="init"
                key: Identifier[140,141] name="y"
                value: Literal[143,144] value=1 raw="1"
      arguments[1]: CallExpression[151,171]
        callee: Identifier[151,158] name="chained"
        arguments: ObjectExpression[159,170]
          properties: Property[161,168] kind="init"
            key: Identifier[161,162] name="x"
            value: Literal[164,168] raw="null"
      arguments[2]: CallExpression[173,184]
        callee: Identifier[173,180] name="chained"
        arguments: ObjectExpression[181,183]
```

## prints {"mode":"beautify"}: code

```
function chained(target) {
  var value = target.x, member = value != null ? value.y : void 0;
  return member;
}
console.log(chained({ x: { y: 1 } }), chained({ x: null }), chained({}));
```

## prints {"mode":"minify"}: code

```
function chained(target){var value=target.x,member=value!=null?value.y:void 0;return member}console.log(chained({x:{y:1}}),chained({x:null}),chained({}));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function chained(target){var value=target.x;return value?.y}console.log(chained({x:{y:1}}),chained({x:null}),chained({}));
```

## prints {"mode":"copy"}: code

```
function chained(target) {
	var value = target.x,
		member = value != null ? value.y : void 0;
	return member;
}
console.log(chained({ x: { y: 1 } }), chained({ x: null }), chained({}));

```
