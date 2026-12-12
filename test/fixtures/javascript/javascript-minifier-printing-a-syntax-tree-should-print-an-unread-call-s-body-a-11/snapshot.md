## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] function[6,14] name[15,16] ([16,17] name[17,18] ,[18,19] name[19,20] )[20,21] {[21,22] return[22,28] typeof[29,35] name[36,37] }[37,38] ;[38,39] name[39,46] .[46,47] name[47,50] ([50,51] name[51,52] ([52,53] )[53,54] )[54,55] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body[0]: VariableDeclaration[0,39] kind="var"
    declarations: VariableDeclarator[4,38]
      id: Identifier[4,5] name="f"
      init: FunctionExpression[6,38]
        id: Identifier[15,16] name="g"
        params[0]: Identifier[17,18] name="a"
        params[1]: Identifier[19,20] name="b"
        body: BlockStatement[21,38]
          body: ReturnStatement[22,37]
            argument: UnaryExpression[29,37] prefix operator="typeof"
              argument: Identifier[36,37] name="g"
  body[1]: ExpressionStatement[39,55]
    expression: CallExpression[39,55]
      callee: MemberExpression[39,50]
        object: Identifier[39,46] name="console"
        property: Identifier[47,50] name="log"
      arguments: CallExpression[51,54]
        callee: Identifier[51,52] name="f"
```

## prints {"mode":"beautify"}: code

```
var f =
  function g(a, b) {
    return typeof g;
  };
console.log(f());
```

## prints {"mode":"minify"}: code

```
var f=function g(a,b){return typeof g};console.log(f());
```

## prints {"mode":"minify","compress":{},"mangle":true,"ie8":true}: code

```
var f=function o(f,n){return typeof o};console.log(f());
```

## prints {"mode":"copy"}: code

```
var f=function g(a,b){return typeof g};console.log(f())
```
