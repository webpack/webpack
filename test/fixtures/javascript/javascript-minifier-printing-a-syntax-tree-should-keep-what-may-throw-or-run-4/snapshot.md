## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] }[9,10] ;[10,11] name[12,13] ([13,14] function[14,22] ([23,24] )[24,25] {[26,27] ([28,29] {[29,30] name[31,34] [[35,36] name[36,37] ][37,38] ([38,39] )[39,40] {[41,42] }[42,43] }[44,45] )[45,46] ;[46,47] }[48,49] )[49,50] ;[50,51] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body[0]: VariableDeclaration[0,11] kind="var"
    declarations: VariableDeclarator[4,10]
      id: Identifier[4,5] name="k"
      init: ObjectExpression[8,10]
  body[1]: ExpressionStatement[12,51]
    expression: CallExpression[12,50]
      callee: Identifier[12,13] name="t"
      arguments: FunctionExpression[14,49]
        body: BlockStatement[26,49]
          body: ExpressionStatement[28,47]
            expression: ObjectExpression[29,45]
              properties: Property[31,43] computed kind="get"
                key: Identifier[36,37] name="k"
                value: FunctionExpression[38,43]
                  body: BlockStatement[41,43]
```

## prints {"mode":"beautify"}: code

```
var k = {};
t(function () {
  ({ get [k]() {} });
});
```

## prints {"mode":"minify"}: code

```
var k={};t(function(){({get[k](){}})});
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
var k={};t(function(){({get[k](){}})});
```

## prints {"mode":"minify","compress":{"pure_conversions":false},"mangle":{}}: code

```
var k={};t(function(){({get[k](){}})});
```

## prints {"mode":"copy"}: code

```
var k = {}; t(function () { ({ get [k]() {} }); });
```
