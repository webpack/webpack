## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,16] ,[16,17] name[18,19] )[19,20] {[21,22] }[22,23] name[24,31] .[31,32] name[32,35] ([35,36] name[36,41] .[41,42] name[42,48] )[48,49] ;[49,50] function[51,59] name[60,67] ([67,68] name[68,69] ,[69,70] name[71,72] )[72,73] {[74,75] }[75,76] delete[77,83] name[84,91] .[91,92] name[92,98] ;[98,99] name[100,107] .[107,108] name[108,111] ([111,112] name[112,119] .[119,120] name[120,126] )[126,127] ;[127,128] function[129,137] name[138,145] ([145,146] name[146,147] ,[147,148] name[149,150] )[150,151] {[152,153] }[153,154] delete[155,161] name[162,169] [[169,170] name[170,173] ][173,174] ;[174,175] name[176,183] .[183,184] name[184,187] ([187,188] name[188,195] .[195,196] name[196,202] )[202,203] ;[203,204] end=205
```

## parses: tree

```
Program[0,205] sourceType="module"
  body[0]: FunctionDeclaration[0,23]
    id: Identifier[9,14] name="plain"
    params[0]: Identifier[15,16] name="a"
    params[1]: Identifier[18,19] name="b"
    body: BlockStatement[21,23]
  body[1]: ExpressionStatement[24,50]
    expression: CallExpression[24,49]
      callee: MemberExpression[24,35]
        object: Identifier[24,31] name="console"
        property: Identifier[32,35] name="log"
      arguments: MemberExpression[36,48]
        object: Identifier[36,41] name="plain"
        property: Identifier[42,48] name="length"
  body[2]: FunctionDeclaration[51,76]
    id: Identifier[60,67] name="removed"
    params[0]: Identifier[68,69] name="a"
    params[1]: Identifier[71,72] name="b"
    body: BlockStatement[74,76]
  body[3]: ExpressionStatement[77,99]
    expression: UnaryExpression[77,98] prefix operator="delete"
      argument: MemberExpression[84,98]
        object: Identifier[84,91] name="removed"
        property: Identifier[92,98] name="length"
  body[4]: ExpressionStatement[100,128]
    expression: CallExpression[100,127]
      callee: MemberExpression[100,111]
        object: Identifier[100,107] name="console"
        property: Identifier[108,111] name="log"
      arguments: MemberExpression[112,126]
        object: Identifier[112,119] name="removed"
        property: Identifier[120,126] name="length"
  body[5]: FunctionDeclaration[129,154]
    id: Identifier[138,145] name="dynamic"
    params[0]: Identifier[146,147] name="a"
    params[1]: Identifier[149,150] name="b"
    body: BlockStatement[152,154]
  body[6]: ExpressionStatement[155,175]
    expression: UnaryExpression[155,174] prefix operator="delete"
      argument: MemberExpression[162,174] computed
        object: Identifier[162,169] name="dynamic"
        property: Identifier[170,173] name="key"
  body[7]: ExpressionStatement[176,204]
    expression: CallExpression[176,203]
      callee: MemberExpression[176,187]
        object: Identifier[176,183] name="console"
        property: Identifier[184,187] name="log"
      arguments: MemberExpression[188,202]
        object: Identifier[188,195] name="dynamic"
        property: Identifier[196,202] name="length"
```

## prints {"mode":"beautify"}: code

```
function plain(a, b) {}
console.log(plain.length);
function removed(a, b) {}
delete removed.length;
console.log(removed.length);
function dynamic(a, b) {}
delete dynamic[key];
console.log(dynamic.length);
```

## prints {"mode":"minify"}: code

```
function plain(a,b){}console.log(plain.length);function removed(a,b){}delete removed.length;console.log(removed.length);function dynamic(a,b){}delete dynamic[key];console.log(dynamic.length);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function plain(a,b){}console.log(2);function removed(a,b){}delete removed.length,console.log(removed.length);function dynamic(a,b){}delete dynamic[key],console.log(dynamic.length);
```

## prints {"mode":"copy"}: code

```
function plain(a, b) {}
console.log(plain.length);
function removed(a, b) {}
delete removed.length;
console.log(removed.length);
function dynamic(a, b) {}
delete dynamic[key];
console.log(dynamic.length);

```
