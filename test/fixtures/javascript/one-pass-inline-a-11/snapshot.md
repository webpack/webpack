## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] {[8,9] name[10,19] :[19,20] {[21,22] name[23,24] :[24,25] num[26,27] }[28,29] ,[29,30] name[31,32] :[32,33] num[34,35] }[36,37] ;[37,38] name[39,46] .[46,47] name[47,50] ([50,51] name[51,52] .[52,53] name[53,54] ,[54,55] name[56,57] .[57,58] name[58,59] )[59,60] ;[60,61] name[62,65] name[66,67] =[68,69] {[70,71] name[72,73] :[73,74] num[75,76] ,[76,77] name[78,81] name[82,83] ([83,84] )[84,85] {[86,87] return[88,94] num[95,96] ;[96,97] }[98,99] }[100,101] ;[101,102] name[103,110] .[110,111] name[111,114] ([114,115] name[115,116] .[116,117] name[117,118] ,[118,119] name[120,121] .[121,122] name[122,123] )[123,124] ;[124,125] end=126
```

## parses: tree

```
Program[0,126] sourceType="module"
  body[0]: VariableDeclaration[0,38] kind="let"
    declarations: VariableDeclarator[4,37]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[8,37]
        properties[0]: Property[10,29] kind="init"
          key: Identifier[10,19] name="__proto__"
          value: ObjectExpression[21,29]
            properties: Property[23,27] kind="init"
              key: Identifier[23,24] name="b"
              value: Literal[26,27] value=2 raw="2"
        properties[1]: Property[31,35] kind="init"
          key: Identifier[31,32] name="a"
          value: Literal[34,35] value=1 raw="1"
  body[1]: ExpressionStatement[39,61]
    expression: CallExpression[39,60]
      callee: MemberExpression[39,50]
        object: Identifier[39,46] name="console"
        property: Identifier[47,50] name="log"
      arguments[0]: MemberExpression[51,54]
        object: Identifier[51,52] name="o"
        property: Identifier[53,54] name="a"
      arguments[1]: MemberExpression[56,59]
        object: Identifier[56,57] name="o"
        property: Identifier[58,59] name="b"
  body[2]: VariableDeclaration[62,102] kind="let"
    declarations: VariableDeclarator[66,101]
      id: Identifier[66,67] name="p"
      init: ObjectExpression[70,101]
        properties[0]: Property[72,76] kind="init"
          key: Identifier[72,73] name="a"
          value: Literal[75,76] value=1 raw="1"
        properties[1]: Property[78,99] kind="get"
          key: Identifier[82,83] name="b"
          value: FunctionExpression[83,99]
            body: BlockStatement[86,99]
              body: ReturnStatement[88,97]
                argument: Literal[95,96] value=2 raw="2"
  body[3]: ExpressionStatement[103,125]
    expression: CallExpression[103,124]
      callee: MemberExpression[103,114]
        object: Identifier[103,110] name="console"
        property: Identifier[111,114] name="log"
      arguments[0]: MemberExpression[115,118]
        object: Identifier[115,116] name="p"
        property: Identifier[117,118] name="a"
      arguments[1]: MemberExpression[120,123]
        object: Identifier[120,121] name="p"
        property: Identifier[122,123] name="b"
```

## prints {"mode":"beautify"}: code

```
let o = { __proto__: { b: 2 }, a: 1 };
console.log(o.a, o.b);
let p =
  {
    a: 1,
    get b() {
      return 2;
    }
  };
console.log(p.a, p.b);
```

## prints {"mode":"minify"}: code

```
let o={__proto__:{b:2},a:1};console.log(o.a,o.b);let p={a:1,get b(){return 2}};console.log(p.a,p.b);
```

## prints {"mode":"minify","compress":{"toplevel":true},"ecma":2020,"mangle":false}: code

```
let o={__proto__:{b:2},a:1};console.log(o.a,o.b);let p={a:1,get b(){return 2}};console.log(p.a,p.b);
```

## prints {"mode":"copy"}: code

```
let o = { __proto__: { b: 2 }, a: 1 };
console.log(o.a, o.b);
let p = { a: 1, get b() { return 2; } };
console.log(p.a, p.b);

```
