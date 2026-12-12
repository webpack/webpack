## tokenizes: tokens

```
name[0,6] .[6,7] name[7,11] ([11,12] num[12,14] )[14,15] ;[15,16] name[16,22] .[22,23] name[23,27] ([27,28] null[28,32] )[32,33] ;[33,34] name[34,40] .[40,41] name[41,47] ([47,48] {[48,49] }[49,50] ,[50,51] {[51,52] name[52,53] :[53,54] num[54,55] }[55,56] )[56,57] ;[57,58] name[58,65] .[65,66] name[66,73] ([73,74] num[74,75] )[75,76] ;[76,77] name[77,83] .[83,84] name[84,90] ([90,91] num[91,92] )[92,93] ;[93,94] name[94,100] .[100,101] name[101,114] ([114,115] +/-[115,116] num[116,117] )[117,118] ;[118,119] name[119,128] ([128,129] string[129,132|130,131]="a" )[132,133] ;[133,134] name[134,135] =[135,136] num[136,137] end=137
```

## parses: tree

```
Program[0,137] sourceType="module"
  body[0]: ExpressionStatement[0,16]
    expression: CallExpression[0,15]
      callee: MemberExpression[0,11]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,11] name="keys"
      arguments: Literal[12,14] value=42 raw="42"
  body[1]: ExpressionStatement[16,34]
    expression: CallExpression[16,33]
      callee: MemberExpression[16,27]
        object: Identifier[16,22] name="Object"
        property: Identifier[23,27] name="keys"
      arguments: Literal[28,32] raw="null"
  body[2]: ExpressionStatement[34,58]
    expression: CallExpression[34,57]
      callee: MemberExpression[34,47]
        object: Identifier[34,40] name="Object"
        property: Identifier[41,47] name="create"
      arguments[0]: ObjectExpression[48,50]
      arguments[1]: ObjectExpression[51,56]
        properties: Property[52,55] kind="init"
          key: Identifier[52,53] name="a"
          value: Literal[54,55] value=1 raw="1"
  body[3]: ExpressionStatement[58,77]
    expression: CallExpression[58,76]
      callee: MemberExpression[58,73]
        object: Identifier[58,65] name="Reflect"
        property: Identifier[66,73] name="ownKeys"
      arguments: Literal[74,75] value=1 raw="1"
  body[4]: ExpressionStatement[77,94]
    expression: CallExpression[77,93]
      callee: MemberExpression[77,90]
        object: Identifier[77,83] name="RegExp"
        property: Identifier[84,90] name="escape"
      arguments: Literal[91,92] value=1 raw="1"
  body[5]: ExpressionStatement[94,119]
    expression: CallExpression[94,118]
      callee: MemberExpression[94,114]
        object: Identifier[94,100] name="String"
        property: Identifier[101,114] name="fromCodePoint"
      arguments: UnaryExpression[115,117] prefix operator="-"
        argument: Literal[116,117] value=1 raw="1"
  body[6]: ExpressionStatement[119,134]
    expression: CallExpression[119,133]
      callee: Identifier[119,128] name="decodeURI"
      arguments: Literal[129,132] value="a" raw="\"a\""
  body[7]: ExpressionStatement[134,137]
    expression: AssignmentExpression[134,137] operator="="
      left: Identifier[134,135] name="x"
      right: Literal[136,137] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
Object.keys(42);
Object.keys(null);
Object.create({}, { a: 1 });
Reflect.ownKeys(1);
RegExp.escape(1);
String.fromCodePoint(-1);
decodeURI("a");
x = 1;
```

## prints {"mode":"minify"}: code

```
Object.keys(42);Object.keys(null);Object.create({},{a:1});Reflect.ownKeys(1);RegExp.escape(1);String.fromCodePoint(-1);decodeURI("a");x=1;
```

## prints {"mode":"minify","compress":{"toplevel":false,"unsafe":true,"builtinsEcma":2026},"mangle":{"toplevel":false}}: code

```
Object.keys(null),Object.create({},{a:1}),Reflect.ownKeys(1),RegExp.escape(1),String.fromCodePoint(-1),x=1;
```

## prints {"mode":"copy"}: code

```
Object.keys(42);Object.keys(null);Object.create({},{a:1});Reflect.ownKeys(1);RegExp.escape(1);String.fromCodePoint(-1);decodeURI("a");x=1
```
