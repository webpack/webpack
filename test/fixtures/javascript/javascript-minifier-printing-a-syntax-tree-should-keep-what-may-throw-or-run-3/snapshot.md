## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] }[9,10] ;[10,11] name[12,13] ([13,14] function[14,22] ([23,24] )[24,25] {[26,27] num[28,29] ==/!=/===/!==[30,32] name[33,34] ;[34,35] name[36,37] </>/<=/>=[38,39] num[40,41] ;[41,42] name[43,44] ==/!=/===/!==[45,48] num[49,50] ;[50,51] null[52,56] ==/!=/===/!==[57,59] name[60,61] ;[61,62] }[63,64] )[64,65] ;[65,66] end=66
```

## parses: tree

```
Program[0,66] sourceType="module"
  body[0]: VariableDeclaration[0,11] kind="var"
    declarations: VariableDeclarator[4,10]
      id: Identifier[4,5] name="y"
      init: ObjectExpression[8,10]
  body[1]: ExpressionStatement[12,66]
    expression: CallExpression[12,65]
      callee: Identifier[12,13] name="t"
      arguments: FunctionExpression[14,64]
        body: BlockStatement[26,64]
          body[0]: ExpressionStatement[28,35]
            expression: BinaryExpression[28,34] operator="=="
              left: Literal[28,29] value=0 raw="0"
              right: Identifier[33,34] name="y"
          body[1]: ExpressionStatement[36,42]
            expression: BinaryExpression[36,41] operator="<"
              left: Identifier[36,37] name="y"
              right: Literal[40,41] value=1 raw="1"
          body[2]: ExpressionStatement[43,51]
            expression: BinaryExpression[43,50] operator="==="
              left: Identifier[43,44] name="y"
              right: Literal[49,50] value=1 raw="1"
          body[3]: ExpressionStatement[52,62]
            expression: BinaryExpression[52,61] operator="=="
              left: Literal[52,56] raw="null"
              right: Identifier[60,61] name="y"
```

## prints {"mode":"beautify"}: code

```
var y = {};
t(
  function() {
    0 == y;
    y < 1;
    y === 1;
    null == y;
  }
);
```

## prints {"mode":"minify"}: code

```
var y={};t(function(){0==y;y<1;y===1;null==y});
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
var y={};t(function(){y==0,y<1});
```

## prints {"mode":"minify","compress":{"pure_conversions":false},"mangle":{}}: code

```
var y={};t(function(){y==0,y<1});
```

## prints {"mode":"copy"}: code

```
var y = {}; t(function () { 0 == y; y < 1; y === 1; null == y; });
```
