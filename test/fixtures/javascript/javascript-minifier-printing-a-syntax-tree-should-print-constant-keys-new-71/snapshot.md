## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[3,5] {[5,6] function[6,14] name[15,21] ([21,22] name[22,23] )[23,24] {[24,25] name[25,26] ([26,27] name[27,28] )[28,29] ;[29,30] return[30,36] name[37,38] }[38,39] name[39,40] ([40,41] ([41,42] )[42,43] =>[43,45] name[45,51] ([51,52] [[52,53] ][53,54] )[54,55] )[55,56] }[56,57] )[57,58] ([58,59] )[59,60] end=60
```

## parses: tree

```
Program[0,60] sourceType="module"
  body: ExpressionStatement[0,60]
    expression: CallExpression[0,60]
      callee: ArrowFunctionExpression[1,57]
        body: BlockStatement[5,57]
          body[0]: FunctionDeclaration[6,39]
            id: Identifier[15,21] name="spread"
            params: Identifier[22,23] name="a"
            body: BlockStatement[24,39]
              body[0]: ExpressionStatement[25,30]
                expression: CallExpression[25,29]
                  callee: Identifier[25,26] name="h"
                  arguments: Identifier[27,28] name="a"
              body[1]: ReturnStatement[30,38]
                argument: Identifier[37,38] name="a"
          body[1]: ExpressionStatement[39,56]
            expression: CallExpression[39,56]
              callee: Identifier[39,40] name="g"
              arguments: ArrowFunctionExpression[41,55] expression
                body: CallExpression[45,55]
                  callee: Identifier[45,51] name="spread"
                  arguments: ArrayExpression[52,54]
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    function spread(a) {
      h(a);
      return a;
    }
    g(() => spread([]));
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{function spread(a){h(a);return a}g(()=>spread([]))})();
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true,"keep_fnames":true}: code

```
g(()=>function spread(a){return h(a),a}([]));
```

## prints {"mode":"copy"}: code

```
(()=>{function spread(a){h(a);return a}g(()=>spread([]))})()
```
