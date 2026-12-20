## tokenizes: tokens

```
name[0,6] .[6,7] name[7,21] ([21,22] name[22,27] .[27,28] name[28,37] ,[37,38] name[39,45] .[45,46] name[46,54] ,[54,55] {[56,57] name[58,63] :[63,64] name[65,66] }[67,68] )[68,69] ;[69,70] function[71,79] name[80,81] ([81,82] )[82,83] {[84,85] const[86,91] [[92,93] {[93,94] name[95,96] :[96,97] name[98,104] ,[104,105] name[106,107] :[107,108] name[109,113] }[114,115] ][115,116] =[117,118] [[119,120] {[120,121] name[122,123] :[123,124] num[125,126] ,[126,127] name[128,129] :[129,130] num[131,132] }[133,134] ][134,135] ;[135,136] return[137,143] name[144,148] ;[148,149] }[150,151] function[152,160] name[161,162] ([162,163] )[163,164] {[165,166] const[167,172] [[173,174] name[174,180] ,[180,181] name[182,186] ][186,187] =[188,189] [[190,191] num[191,192] ,[192,193] num[194,195] ][195,196] ;[196,197] return[198,204] name[205,209] ;[209,210] }[211,212] end=213
```

## parses: tree

```
Program[0,213] sourceType="module"
  body[0]: ExpressionStatement[0,70]
    expression: CallExpression[0,69]
      callee: MemberExpression[0,21]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,21] name="defineProperty"
      arguments[0]: MemberExpression[22,37]
        object: Identifier[22,27] name="Array"
        property: Identifier[28,37] name="prototype"
      arguments[1]: MemberExpression[39,54]
        object: Identifier[39,45] name="Symbol"
        property: Identifier[46,54] name="iterator"
      arguments[2]: ObjectExpression[56,68]
        properties: Property[58,66] kind="init"
          key: Identifier[58,63] name="value"
          value: Identifier[65,66] name="g"
  body[1]: FunctionDeclaration[71,151]
    id: Identifier[80,81] name="a"
    body: BlockStatement[84,151]
      body[0]: VariableDeclaration[86,136] kind="const"
        declarations: VariableDeclarator[92,135]
          id: ArrayPattern[92,116]
            elements: ObjectPattern[93,115]
              properties[0]: Property[95,104] kind="init"
                key: Identifier[95,96] name="x"
                value: Identifier[98,104] name="unused"
              properties[1]: Property[106,113] kind="init"
                key: Identifier[106,107] name="y"
                value: Identifier[109,113] name="used"
          init: ArrayExpression[119,135]
            elements: ObjectExpression[120,134]
              properties[0]: Property[122,126] kind="init"
                key: Identifier[122,123] name="x"
                value: Literal[125,126] value=0 raw="0"
              properties[1]: Property[128,132] kind="init"
                key: Identifier[128,129] name="y"
                value: Literal[131,132] value=1 raw="1"
      body[1]: ReturnStatement[137,149]
        argument: Identifier[144,148] name="used"
  body[2]: FunctionDeclaration[152,212]
    id: Identifier[161,162] name="b"
    body: BlockStatement[165,212]
      body[0]: VariableDeclaration[167,197] kind="const"
        declarations: VariableDeclarator[173,196]
          id: ArrayPattern[173,187]
            elements[0]: Identifier[174,180] name="unused"
            elements[1]: Identifier[182,186] name="used"
          init: ArrayExpression[190,196]
            elements[0]: Literal[191,192] value=1 raw="1"
            elements[1]: Literal[194,195] value=2 raw="2"
      body[1]: ReturnStatement[198,210]
        argument: Identifier[205,209] name="used"
```

## prints {"mode":"beautify"}: code

```
Object.defineProperty(Array.prototype, Symbol.iterator, { value: g });
function a() {
  const [{ x: unused, y: used }] = [{ x: 0, y: 1 }];
  return used;
}
function b() {
  const [unused, used] = [1, 2];
  return used;
}
```

## prints {"mode":"minify"}: code

```
Object.defineProperty(Array.prototype,Symbol.iterator,{value:g});function a(){const[{x:unused,y:used}]=[{x:0,y:1}];return used}function b(){const[unused,used]=[1,2];return used}
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
Object.defineProperty(Array.prototype,Symbol.iterator,{value:g});function a(){let[{x:e,y:u}]=[{x:0,y:1}];return u}function b(){let[e,u]=[1,2];return u}
```

## prints {"mode":"copy"}: code

```
Object.defineProperty(Array.prototype, Symbol.iterator, { value: g });
function a() { const [{ x: unused, y: used }] = [{ x: 0, y: 1 }]; return used; }
function b() { const [unused, used] = [1, 2]; return used; }

```
