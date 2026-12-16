## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] {[13,14] name[15,16] :[16,17] num[18,19] ,[19,20] name[21,22] :[22,23] num[24,25] }[26,27] ;[27,28] name[29,36] .[36,37] name[37,40] ([40,41] delete[41,47] name[48,54] ?.[54,56] name[56,57] ,[57,58] name[59,65] .[65,66] name[66,67] ,[67,68] name[69,75] .[75,76] name[76,77] )[77,78] ;[78,79] name[80,87] .[87,88] name[88,91] ([91,92] delete[92,98] name[99,105] ?.[105,107] [[107,108] string[108,111|109,110]="b" ][111,112] ,[112,113] name[114,120] .[120,121] name[121,122] )[122,123] ;[123,124] name[125,132] .[132,133] name[133,136] ([136,137] delete[137,143] ([144,145] name[145,151] ?.[151,153] name[153,154] )[154,155] ,[155,156] name[157,163] .[163,164] name[164,165] )[165,166] ;[166,167] var[168,171] name[172,178] =[179,180] null[181,185] ;[185,186] name[187,194] .[194,195] name[195,198] ([198,199] delete[199,205] name[206,212] ?.[212,214] name[214,215] )[215,216] ;[216,217] end=218
```

## parses: tree

```
Program[0,218] sourceType="module"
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
  body[3]: ExpressionStatement[125,167]
    expression: CallExpression[125,166]
      callee: MemberExpression[125,136]
        object: Identifier[125,132] name="console"
        property: Identifier[133,136] name="log"
      arguments[0]: UnaryExpression[137,155] prefix operator="delete"
        argument: ChainExpression[145,154]
          expression: MemberExpression[145,154] optional
            object: Identifier[145,151] name="object"
            property: Identifier[153,154] name="a"
      arguments[1]: MemberExpression[157,165]
        object: Identifier[157,163] name="object"
        property: Identifier[164,165] name="a"
  body[4]: VariableDeclaration[168,186] kind="var"
    declarations: VariableDeclarator[172,185]
      id: Identifier[172,178] name="absent"
      init: Literal[181,185] raw="null"
  body[5]: ExpressionStatement[187,217]
    expression: CallExpression[187,216]
      callee: MemberExpression[187,198]
        object: Identifier[187,194] name="console"
        property: Identifier[195,198] name="log"
      arguments: UnaryExpression[199,215] prefix operator="delete"
        argument: ChainExpression[206,215]
          expression: MemberExpression[206,215] optional
            object: Identifier[206,212] name="absent"
            property: Identifier[214,215] name="a"
```

## prints {"mode":"beautify"}: code

```
var object = { a: 1, b: 2 };
console.log(delete object?.a, object.a, object.b);
console.log(delete object?.["b"], object.b);
console.log(delete object?.a, object.a);
var absent = null;
console.log(delete absent?.a);
```

## prints {"mode":"minify"}: code

```
var object={a:1,b:2};console.log(delete object?.a,object.a,object.b);console.log(delete object?.["b"],object.b);console.log(delete object?.a,object.a);var absent=null;console.log(delete absent?.a);
```

## prints {"mode":"minify","compress":false,"mangle":false}: code

```
var object={a:1,b:2};console.log(delete object?.a,object.a,object.b);console.log(delete object?.["b"],object.b);console.log(delete object?.a,object.a);var absent=null;console.log(delete absent?.a);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false}: code

```
var object={a:1,b:2};console.log(delete object?.a,object.a,object.b),console.log(delete object?.b,object.b),console.log(delete object?.a,object.a);var absent=null;console.log(delete absent?.a);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true}: code

```
var e={a:1,b:2};console.log(delete e?.a,e.a,e.b),console.log(delete e?.b,e.b),console.log(delete e?.a,e.a),console.log(!0);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false}: code

```
var object={a:1,b:2};console.log(delete object?.a,object.a,object.b),console.log(delete object?.b,object.b),console.log(delete object?.a,object.a);var absent=null;console.log(delete absent?.a);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false}}: code

```
var object={a:1,b:2}
console.log(delete object?.a,object.a,object.b)
console.log(delete object?.b,object.b)
console.log(delete object?.a,object.a)
var absent=null
console.log(delete absent?.a)

```

## prints {"mode":"copy"}: code

```
var object = { a: 1, b: 2 };
console.log(delete object?.a, object.a, object.b);
console.log(delete object?.["b"], object.b);
console.log(delete (object?.a), object.a);
var absent = null;
console.log(delete absent?.a);

```
