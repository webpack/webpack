## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] {[10,11] name[12,13] ([13,14] )[14,15] {[16,17] return[18,24] this[25,29] ==/!=/===/!==[30,33] name[34,43] ;[43,44] }[45,46] }[47,48] ;[48,49] function[50,58] name[59,60] ([60,61] name[61,62] ,[62,63] name[64,65] )[65,66] {[67,68] var[69,72] name[73,74] ;[74,75] return[76,82] [[83,84] ([84,85] name[85,86] =[87,88] name[89,90] .[90,91] name[91,92] )[92,93] ?.[93,95] ([95,96] )[96,97] ,[97,98] ([99,100] name[100,101] =[102,103] name[104,105] .[105,106] name[106,107] )[107,108] ?.[108,110] ([110,111] )[111,112] ][112,113] ;[113,114] }[115,116] name[117,124] .[124,125] name[125,128] ([128,129] name[129,130] ([130,131] name[131,132] ,[132,133] name[134,135] )[135,136] ,[136,137] name[138,139] ([139,140] name[140,141] ,[141,142] name[143,144] )[144,145] )[145,146] ;[146,147] end=148
```

## parses: tree

```
Program[0,148] sourceType="module"
  body[0]: VariableDeclaration[0,49] kind="const"
    declarations: VariableDeclarator[6,48]
      id: Identifier[6,7] name="o"
      init: ObjectExpression[10,48]
        properties: Property[12,46] method kind="init"
          key: Identifier[12,13] name="f"
          value: FunctionExpression[13,46]
            body: BlockStatement[16,46]
              body: ReturnStatement[18,44]
                argument: BinaryExpression[25,43] operator="==="
                  left: ThisExpression[25,29]
                  right: Identifier[34,43] name="undefined"
  body[1]: FunctionDeclaration[50,116]
    id: Identifier[59,60] name="f"
    params[0]: Identifier[61,62] name="a"
    params[1]: Identifier[64,65] name="b"
    body: BlockStatement[67,116]
      body[0]: VariableDeclaration[69,75] kind="var"
        declarations: VariableDeclarator[73,74]
          id: Identifier[73,74] name="t"
      body[1]: ReturnStatement[76,114]
        argument: ArrayExpression[83,113]
          elements[0]: ChainExpression[84,97]
            expression: CallExpression[84,97] optional
              callee: AssignmentExpression[85,92] operator="="
                left: Identifier[85,86] name="t"
                right: MemberExpression[89,92]
                  object: Identifier[89,90] name="a"
                  property: Identifier[91,92] name="f"
          elements[1]: ChainExpression[99,112]
            expression: CallExpression[99,112] optional
              callee: AssignmentExpression[100,107] operator="="
                left: Identifier[100,101] name="t"
                right: MemberExpression[104,107]
                  object: Identifier[104,105] name="b"
                  property: Identifier[106,107] name="f"
  body[2]: ExpressionStatement[117,147]
    expression: CallExpression[117,146]
      callee: MemberExpression[117,128]
        object: Identifier[117,124] name="console"
        property: Identifier[125,128] name="log"
      arguments[0]: CallExpression[129,136]
        callee: Identifier[129,130] name="f"
        arguments[0]: Identifier[131,132] name="o"
        arguments[1]: Identifier[134,135] name="o"
      arguments[1]: CallExpression[138,145]
        callee: Identifier[138,139] name="f"
        arguments[0]: Identifier[140,141] name="o"
        arguments[1]: Identifier[143,144] name="o"
```

## prints {"mode":"beautify"}: code

```
const o = {
  f() {
    return this === undefined;
  },
};
function f(a, b) {
  var t;
  return [(t = a.f)?.(), (t = b.f)?.()];
}
console.log(f(o, o), f(o, o));
```

## prints {"mode":"minify"}: code

```
const o={f(){return this===undefined}};function f(a,b){var t;return[(t=a.f)?.(),(t=b.f)?.()]}console.log(f(o,o),f(o,o));
```

## prints {"mode":"minify","ecma":2020,"sourceType":"module","module":true,"compress":{},"mangle":false}: code

```
let o={f(){return this===void 0}};function f(a,b){var t;return[(t=a.f)?.(),(t=b.f)?.()]}console.log(f(o,o),f(o,o));
```

## prints {"mode":"copy"}: code

```
const o = { f() { return this === undefined; } };
function f(a, b) { var t; return [(t = a.f)?.(), (t = b.f)?.()]; }
console.log(f(o, o), f(o, o));

```
