## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] function[6,14] ([14,15] name[15,16] )[16,17] {[17,18] return[18,24] name[25,26] .[26,27] name[27,28] +/-[28,29] name[29,30] .[30,31] name[31,32] }[32,33] ([33,34] name[34,35] ([35,36] num[36,37] )[37,38] )[38,39] ;[39,40] name[40,43] ([43,44] name[44,45] ,[45,46] name[46,47] )[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body[0]: VariableDeclaration[0,40] kind="var"
    declarations: VariableDeclarator[4,39]
      id: Identifier[4,5] name="a"
      init: CallExpression[6,39]
        callee: FunctionExpression[6,33]
          params: Identifier[15,16] name="o"
          body: BlockStatement[17,33]
            body: ReturnStatement[18,32]
              argument: BinaryExpression[25,32] operator="+"
                left: MemberExpression[25,28]
                  object: Identifier[25,26] name="o"
                  property: Identifier[27,28] name="x"
                right: MemberExpression[29,32]
                  object: Identifier[29,30] name="o"
                  property: Identifier[31,32] name="y"
        arguments: CallExpression[34,38]
          callee: Identifier[34,35] name="r"
          arguments: Literal[36,37] value=1 raw="1"
  body[1]: ExpressionStatement[40,48]
    expression: CallExpression[40,48]
      callee: Identifier[40,43] name="use"
      arguments[0]: Identifier[44,45] name="a"
      arguments[1]: Identifier[46,47] name="a"
```

## prints {"mode":"beautify"}: code

```
var a =
  function (o) {
    return o.x + o.y;
  }(r(1));
use(a, a);
```

## prints {"mode":"minify"}: code

```
var a=function(o){return o.x+o.y}(r(1));use(a,a);
```

## prints {"mode":"copy"}: code

```
var a=function(o){return o.x+o.y}(r(1));use(a,a)
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var o=r(1),a=o.x+o.y;use(a,a);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var a=function(o){return o.x+o.y}(r(1));use(a,a);
```
