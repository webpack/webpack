## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[15,18] name[19,22] =[23,24] name[25,26] ([26,27] )[27,28] ,[28,29] name[30,31] =[32,33] name[34,35] ([35,36] )[36,37] ;[37,38] function[39,47] name[48,49] ([49,50] name[50,51] )[51,52] {[52,53] name[54,55] .[55,56] name[56,57] ([57,58] name[58,59] )[59,60] }[61,62] var[63,66] name[67,68] =[69,70] string[71,74|72,73]="x" ;[74,75] var[76,79] name[80,89] =[90,91] name[92,93] ([93,94] )[94,95] ;[95,96] return[97,103] {[104,105] name[106,109] ,[109,110] name[111,112] ,[112,113] name[114,115] ,[115,116] name[117,118] ,[118,119] name[120,129] }[130,131] }[132,133] end=133
```

## parses: tree

```
Program[0,133] sourceType="module"
  body: FunctionDeclaration[0,133]
    id: Identifier[9,10] name="m"
    params: Identifier[11,12] name="o"
    body: BlockStatement[13,133]
      body[0]: VariableDeclaration[15,38] kind="var"
        declarations[0]: VariableDeclarator[19,28]
          id: Identifier[19,22] name="add"
          init: CallExpression[25,28]
            callee: Identifier[25,26] name="g"
        declarations[1]: VariableDeclarator[30,37]
          id: Identifier[30,31] name="b"
          init: CallExpression[34,37]
            callee: Identifier[34,35] name="h"
      body[1]: FunctionDeclaration[39,62]
        id: Identifier[48,49] name="f"
        params: Identifier[50,51] name="a"
        body: BlockStatement[52,62]
          body: ExpressionStatement[54,60]
            expression: CallExpression[54,60]
              callee: MemberExpression[54,57]
                object: Identifier[54,55] name="o"
                property: Identifier[56,57] name="x"
              arguments: Identifier[58,59] name="a"
      body[2]: VariableDeclaration[63,75] kind="var"
        declarations: VariableDeclarator[67,74]
          id: Identifier[67,68] name="c"
          init: Literal[71,74] value="x" raw="\"x\""
      body[3]: VariableDeclaration[76,96] kind="var"
        declarations: VariableDeclarator[80,95]
          id: Identifier[80,89] name="__proto__"
          init: CallExpression[92,95]
            callee: Identifier[92,93] name="g"
      body[4]: ReturnStatement[97,131]
        argument: ObjectExpression[104,131]
          properties[0]: Property[106,109] shorthand kind="init"
            key: Identifier[106,109] name="add"
            value: Identifier[106,109] name="add"
          properties[1]: Property[111,112] shorthand kind="init"
            key: Identifier[111,112] name="b"
            value: Identifier[111,112] name="b"
          properties[2]: Property[114,115] shorthand kind="init"
            key: Identifier[114,115] name="f"
            value: Identifier[114,115] name="f"
          properties[3]: Property[117,118] shorthand kind="init"
            key: Identifier[117,118] name="c"
            value: Identifier[117,118] name="c"
          properties[4]: Property[120,129] shorthand kind="init"
            key: Identifier[120,129] name="__proto__"
            value: Identifier[120,129] name="__proto__"
```

## prints {"mode":"beautify"}: code

```
function m(o) {
  var add = g(), b = h();
  function f(a) {
    o.x(a);
  }
  var c = "x";
  var __proto__ = g();
  return { add: add, b: b, f: f, c: c, ["__proto__"]: __proto__ };
}
```

## prints {"mode":"minify"}: code

```
function m(o){var add=g(),b=h();function f(a){o.x(a)}var c="x";var __proto__=g();return{add:add,b:b,f:f,c:c,["__proto__"]:__proto__}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"ecma":2015}: code

```
function m(o){var _=g(),b=h();return{add:_,b,f:function(_){o.x(_)},c:`x`,["__proto__"]:g()}}
```

## prints {"mode":"copy"}: code

```
function m(o){ var add = g(), b = h(); function f(a){ o.x(a) } var c = "x"; var __proto__ = g(); return { add, b, f, c, __proto__ } }
```
