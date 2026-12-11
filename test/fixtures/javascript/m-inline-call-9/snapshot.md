## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] [[13,14] ][14,15] ;[15,16] var[17,20] name[21,26] =[27,28] function[29,37] name[38,41] ([41,42] )[42,43] {[44,45] name[46,52] .[52,53] name[53,57] ([57,58] name[58,61] )[61,62] ;[62,63] }[64,65] ;[65,66] [[67,68] num[68,69] ,[69,70] num[71,72] ][72,73] .[73,74] name[74,77] ([77,78] ([78,79] )[79,80] =>[81,83] name[84,89] ([89,90] )[90,91] )[91,92] ;[92,93] var[94,97] name[98,102] =[103,104] function[105,113] ([114,115] )[115,116] {[117,118] name[119,125] .[125,126] name[126,130] ([130,131] num[131,132] )[132,133] ;[133,134] }[135,136] ;[136,137] [[138,139] num[139,140] ,[140,141] num[142,143] ][143,144] .[144,145] name[145,148] ([148,149] ([149,150] )[150,151] =>[152,154] name[155,159] ([159,160] )[160,161] )[161,162] ;[162,163] end=164
```

## parses: tree

```
Program[0,164] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,10] name="result"
      init: ArrayExpression[13,15]
  body[1]: VariableDeclaration[17,66] kind="var"
    declarations: VariableDeclarator[21,65]
      id: Identifier[21,26] name="named"
      init: FunctionExpression[29,65]
        id: Identifier[38,41] name="foo"
        body: BlockStatement[44,65]
          body: ExpressionStatement[46,63]
            expression: CallExpression[46,62]
              callee: MemberExpression[46,57]
                object: Identifier[46,52] name="result"
                property: Identifier[53,57] name="push"
              arguments: Identifier[58,61] name="foo"
  body[2]: ExpressionStatement[67,93]
    expression: CallExpression[67,92]
      callee: MemberExpression[67,77]
        object: ArrayExpression[67,73]
          elements[0]: Literal[68,69] value=0 raw="0"
          elements[1]: Literal[71,72] value=1 raw="1"
        property: Identifier[74,77] name="map"
      arguments: ArrowFunctionExpression[78,91] expression
        body: CallExpression[84,91]
          callee: Identifier[84,89] name="named"
  body[3]: VariableDeclaration[94,137] kind="var"
    declarations: VariableDeclarator[98,136]
      id: Identifier[98,102] name="bare"
      init: FunctionExpression[105,136]
        body: BlockStatement[117,136]
          body: ExpressionStatement[119,134]
            expression: CallExpression[119,133]
              callee: MemberExpression[119,130]
                object: Identifier[119,125] name="result"
                property: Identifier[126,130] name="push"
              arguments: Literal[131,132] value=1 raw="1"
  body[4]: ExpressionStatement[138,163]
    expression: CallExpression[138,162]
      callee: MemberExpression[138,148]
        object: ArrayExpression[138,144]
          elements[0]: Literal[139,140] value=0 raw="0"
          elements[1]: Literal[142,143] value=1 raw="1"
        property: Identifier[145,148] name="map"
      arguments: ArrowFunctionExpression[149,161] expression
        body: CallExpression[155,161]
          callee: Identifier[155,159] name="bare"
```

## prints {"mode":"beautify"}: code

```
var result = [];
var named =
  function foo() {
    result.push(foo);
  };
[0, 1].map(() => named());
var bare =
  function() {
    result.push(1);
  };
[0, 1].map(() => bare());
```

## prints {"mode":"minify"}: code

```
var result=[];var named=function foo(){result.push(foo)};[0,1].map(()=>named());var bare=function(){result.push(1)};[0,1].map(()=>bare());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var result=[],named=function foo(){result.push(foo)};[0,1].map(()=>named()),[0,1].map(()=>function(){result.push(1)}());
```

## prints {"mode":"copy"}: code

```
var result = [];
var named = function foo() { result.push(foo); };
[0, 1].map(() => named());
var bare = function () { result.push(1); };
[0, 1].map(() => bare());

```
