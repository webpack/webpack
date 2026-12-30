## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,14] ,[14,15] name[15,23] )[23,24] {[24,25] name[25,29] .[29,30] name[30,33] ([33,34] +/-[34,35] name[35,38] )[38,39] ;[39,40] name[40,44] .[44,45] name[45,48] ([48,49] name[49,57] )[57,58] }[58,59] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body: FunctionDeclaration[0,59]
    id: Identifier[9,10] name="h"
    params[0]: Identifier[11,14] name="NaN"
    params[1]: Identifier[15,23] name="Infinity"
    body: BlockStatement[24,59]
      body[0]: ExpressionStatement[25,40]
        expression: CallExpression[25,39]
          callee: MemberExpression[25,33]
            object: Identifier[25,29] name="Math"
            property: Identifier[30,33] name="abs"
          arguments: UnaryExpression[34,38] prefix operator="-"
            argument: Identifier[35,38] name="NaN"
      body[1]: ExpressionStatement[40,58]
        expression: CallExpression[40,58]
          callee: MemberExpression[40,48]
            object: Identifier[40,44] name="Math"
            property: Identifier[45,48] name="abs"
          arguments: Identifier[49,57] name="Infinity"
```

## prints {"mode":"beautify"}: code

```
function h(NaN, Infinity) {
  Math.abs(-NaN);
  Math.abs(Infinity);
}
```

## prints {"mode":"minify"}: code

```
function h(NaN,Infinity){Math.abs(-NaN);Math.abs(Infinity)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function h(a,n){Math.abs(-a),Math.abs(n)}
```

## prints {"mode":"copy"}: code

```
function h(NaN,Infinity){Math.abs(-NaN);Math.abs(Infinity)}
```
