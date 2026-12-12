## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[3,5] {[5,6] name[6,9] name[10,11] =[11,12] name[12,13] ([13,14] )[14,15] ;[15,16] name[16,17] ([17,18] name[18,19] )[19,20] ;[20,21] name[21,22] ([22,23] name[23,24] )[24,25] }[25,26] )[26,27] ([27,28] )[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ExpressionStatement[0,29]
    expression: CallExpression[0,29]
      callee: ArrowFunctionExpression[1,26]
        body: BlockStatement[5,26]
          body[0]: VariableDeclaration[6,16] kind="let"
            declarations: VariableDeclarator[10,15]
              id: Identifier[10,11] name="a"
              init: CallExpression[12,15]
                callee: Identifier[12,13] name="g"
          body[1]: ExpressionStatement[16,21]
            expression: CallExpression[16,20]
              callee: Identifier[16,17] name="h"
              arguments: Identifier[18,19] name="a"
          body[2]: ExpressionStatement[21,25]
            expression: CallExpression[21,25]
              callee: Identifier[21,22] name="h"
              arguments: Identifier[23,24] name="a"
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    let a = g();
    h(a);
    h(a);
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{let a=g();h(a);h(a)})();
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":false}: code

```
{let a=g();h(a),h(a)}
```

## prints {"mode":"copy"}: code

```
(()=>{let a=g();h(a);h(a)})()
```
