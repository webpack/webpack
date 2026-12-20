## tokenizes: tokens

```
name[0,6] .[6,7] name[7,11] =[11,12] name[12,13] ;[13,14] name[14,20] .[20,21] name[21,25] ([25,26] {[26,27] }[27,28] )[28,29] ;[29,30] var[30,33] name[34,35] =[35,36] name[36,42] ;[42,43] name[43,44] .[44,45] name[45,53] =[53,54] name[54,55] ;[55,56] name[56,62] .[62,63] name[63,71] ([71,72] {[72,73] }[73,74] )[74,75] ;[75,76] name[76,82] .[82,83] name[83,89] ([89,90] name[90,94] ,[94,95] name[95,96] )[96,97] ;[97,98] name[98,102] .[102,103] name[103,106] ([106,107] )[107,108] ;[108,109] name[109,114] .[114,115] name[115,122] ([122,123] num[123,124] )[124,125] ;[125,126] name[126,127] =[127,128] num[128,129] end=129
```

## parses: tree

```
Program[0,129] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,13] operator="="
      left: MemberExpression[0,11]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,11] name="keys"
      right: Identifier[12,13] name="f"
  body[1]: ExpressionStatement[14,30]
    expression: CallExpression[14,29]
      callee: MemberExpression[14,25]
        object: Identifier[14,20] name="Object"
        property: Identifier[21,25] name="keys"
      arguments: ObjectExpression[26,28]
  body[2]: VariableDeclaration[30,43] kind="var"
    declarations: VariableDeclarator[34,42]
      id: Identifier[34,35] name="o"
      init: Identifier[36,42] name="Object"
  body[3]: ExpressionStatement[43,56]
    expression: AssignmentExpression[43,55] operator="="
      left: MemberExpression[43,53]
        object: Identifier[43,44] name="o"
        property: Identifier[45,53] name="isFrozen"
      right: Identifier[54,55] name="g"
  body[4]: ExpressionStatement[56,76]
    expression: CallExpression[56,75]
      callee: MemberExpression[56,71]
        object: Identifier[56,62] name="Object"
        property: Identifier[63,71] name="isFrozen"
      arguments: ObjectExpression[72,74]
  body[5]: ExpressionStatement[76,98]
    expression: CallExpression[76,97]
      callee: MemberExpression[76,89]
        object: Identifier[76,82] name="Object"
        property: Identifier[83,89] name="assign"
      arguments[0]: Identifier[90,94] name="Date"
      arguments[1]: Identifier[95,96] name="h"
  body[6]: ExpressionStatement[98,109]
    expression: CallExpression[98,108]
      callee: MemberExpression[98,106]
        object: Identifier[98,102] name="Date"
        property: Identifier[103,106] name="now"
  body[7]: ExpressionStatement[109,126]
    expression: CallExpression[109,125]
      callee: MemberExpression[109,122]
        object: Identifier[109,114] name="Array"
        property: Identifier[115,122] name="isArray"
      arguments: Literal[123,124] value=1 raw="1"
  body[8]: ExpressionStatement[126,129]
    expression: AssignmentExpression[126,129] operator="="
      left: Identifier[126,127] name="x"
      right: Literal[128,129] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
Object.keys = f;
Object.keys({});
var o = Object;
o.isFrozen = g;
Object.isFrozen({});
Object.assign(Date, h);
Date.now();
Array.isArray(1);
x = 1;
```

## prints {"mode":"minify"}: code

```
Object.keys=f;Object.keys({});var o=Object;o.isFrozen=g;Object.isFrozen({});Object.assign(Date,h);Date.now();Array.isArray(1);x=1;
```

## prints {"mode":"minify","compress":{"toplevel":false,"unsafe":true,"builtinsEcma":2020},"mangle":{"toplevel":false}}: code

```
Object.keys=f,Object.keys({});var o=Object;o.isFrozen=g,Object.isFrozen({}),Object.assign(Date,h),Date.now(),x=1;
```

## prints {"mode":"copy"}: code

```
Object.keys=f;Object.keys({});var o=Object;o.isFrozen=g;Object.isFrozen({});Object.assign(Date,h);Date.now();Array.isArray(1);x=1
```
