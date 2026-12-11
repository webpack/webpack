## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] comment[8,23|10,21|8,10]/* ([24,25] ([25,26] )[26,27] =>[28,30] num[31,32] )[32,33] ([33,34] )[34,35] ;[35,36] name[37,40] ([40,41] name[41,42] )[42,43] ;[43,44] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body[0]: VariableDeclaration[0,36] kind="var"
    declarations: VariableDeclarator[4,35]
      id: Identifier[4,5] name="x"
      init: CallExpression[24,35]
        callee: ArrowFunctionExpression[25,32] expression
          body: Literal[31,32] value=1 raw="1"
  body[1]: ExpressionStatement[37,44]
    expression: CallExpression[37,43]
      callee: Identifier[37,40] name="use"
      arguments: Identifier[41,42] name="x"
```

## prints {"mode":"beautify"}: code

```
var x = (() => 1)();
use(x);
```

## prints {"mode":"minify"}: code

```
var x=(()=>1)();use(x);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var x=1;use(x);
```

## prints {"mode":"copy"}: code

```
var x = /* @__PURE__ */ (() => 1)(); use(x);

```
