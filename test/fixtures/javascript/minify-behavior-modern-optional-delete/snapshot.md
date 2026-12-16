## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] {[13,14] name[15,16] :[16,17] num[18,19] ,[19,20] name[21,22] :[22,23] num[24,25] }[26,27] ;[27,28] name[29,36] .[36,37] name[37,40] ([40,41] delete[41,47] name[48,54] ?.[54,56] name[56,57] ,[57,58] name[59,65] .[65,66] name[66,67] ,[67,68] name[69,75] .[75,76] name[76,77] )[77,78] ;[78,79] name[80,87] .[87,88] name[88,91] ([91,92] delete[92,98] name[99,105] ?.[105,107] [[107,108] string[108,111|109,110]="b" ][111,112] ,[112,113] name[114,120] .[120,121] name[121,122] )[122,123] ;[123,124] var[125,128] name[129,135] =[136,137] null[138,142] ;[142,143] name[144,151] .[151,152] name[152,155] ([155,156] delete[156,162] name[163,169] ?.[169,171] name[171,172] )[172,173] ;[173,174] end=175
```

## parses: tree

```
Program[0,175] sourceType="module"
  body[0]: VariableDeclaration[0,28] kind="var"
    declarations: VariableDeclarator[4,27]
      id: Identifier[4,10] name="object"
      init: ObjectExpression[13,27]
        properties[0]: Property[15,19] kind="init"
          key: Identifier[15,16] name="a"
          value: Literal[18,19] value=1 raw="1"
        properties[1]: Property[21,25] kind="init"
          key: Identifier[21,22] name="b"
          value: Literal[24,25] value=2 raw="2"
  body[1]: ExpressionStatement[29,79]
    expression: CallExpression[29,78]
      callee: MemberExpression[29,40]
        object: Identifier[29,36] name="console"
        property: Identifier[37,40] name="log"
      arguments[0]: UnaryExpression[41,57] prefix operator="delete"
        argument: ChainExpression[48,57]
          expression: MemberExpression[48,57] optional
            object: Identifier[48,54] name="object"
            property: Identifier[56,57] name="a"
      arguments[1]: MemberExpression[59,67]
        object: Identifier[59,65] name="object"
        property: Identifier[66,67] name="a"
      arguments[2]: MemberExpression[69,77]
        object: Identifier[69,75] name="object"
        property: Identifier[76,77] name="b"
  body[2]: ExpressionStatement[80,124]
    expression: CallExpression[80,123]
      callee: MemberExpression[80,91]
        object: Identifier[80,87] name="console"
        property: Identifier[88,91] name="log"
      arguments[0]: UnaryExpression[92,112] prefix operator="delete"
        argument: ChainExpression[99,112]
          expression: MemberExpression[99,112] computed optional
            object: Identifier[99,105] name="object"
            property: Literal[108,111] value="b" raw="\"b\""
      arguments[1]: MemberExpression[114,122]
        object: Identifier[114,120] name="object"
        property: Identifier[121,122] name="b"
  body[3]: VariableDeclaration[125,143] kind="var"
    declarations: VariableDeclarator[129,142]
      id: Identifier[129,135] name="absent"
      init: Literal[138,142] raw="null"
  body[4]: ExpressionStatement[144,174]
    expression: CallExpression[144,173]
      callee: MemberExpression[144,155]
        object: Identifier[144,151] name="console"
        property: Identifier[152,155] name="log"
      arguments: UnaryExpression[156,172] prefix operator="delete"
        argument: ChainExpression[163,172]
          expression: MemberExpression[163,172] optional
            object: Identifier[163,169] name="absent"
            property: Identifier[171,172] name="a"
```

## prints {"mode":"beautify"}: code

```
var object = { a: 1, b: 2 };
console.log(delete object?.a, object.a, object.b);
console.log(delete object?.["b"], object.b);
var absent = null;
console.log(delete absent?.a);
```

## prints {"mode":"minify"}: code

```
var object={a:1,b:2};console.log(delete object?.a,object.a,object.b);console.log(delete object?.["b"],object.b);var absent=null;console.log(delete absent?.a);
```

## prints {"mode":"minify","compress":false,"mangle":false}: code

```
var object={a:1,b:2};console.log(delete object?.a,object.a,object.b);console.log(delete object?.["b"],object.b);var absent=null;console.log(delete absent?.a);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false}: code

```
var object={a:1,b:2};console.log(delete object?.a,object.a,object.b),console.log(delete object?.b,object.b);var absent=null;console.log(delete absent?.a);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true}: code

```
var e={a:1,b:2};console.log(delete e?.a,e.a,e.b),console.log(delete e?.b,e.b),console.log(!0);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false}: code

```
var object={a:1,b:2};console.log(delete object?.a,object.a,object.b),console.log(delete object?.b,object.b);var absent=null;console.log(delete absent?.a);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false}}: code

```
var object={a:1,b:2}
console.log(delete object?.a,object.a,object.b)
console.log(delete object?.b,object.b)
var absent=null
console.log(delete absent?.a)

```

## prints {"mode":"copy"}: code

```
var object = { a: 1, b: 2 };
console.log(delete object?.a, object.a, object.b);
console.log(delete object?.["b"], object.b);
var absent = null;
console.log(delete absent?.a);

```
