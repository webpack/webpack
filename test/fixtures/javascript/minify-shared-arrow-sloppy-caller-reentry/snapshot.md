## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] const[12,17] name[18,19] =[19,20] name[20,21] =>[21,23] {[23,24] name[24,25] ([25,26] )[26,27] ;[27,28] return[28,34] name[35,36] }[36,37] ;[37,38] name[38,45] .[45,46] name[46,49] ([49,50] name[50,51] ([51,52] num[52,53] )[53,54] ,[54,55] name[55,56] ([56,57] num[57,58] )[58,59] ,[59,60] name[60,72] )[72,73] }[73,74] )[74,75] ([75,76] )[76,77] ;[77,78] end=79
```

## parses: tree

```
Program[0,79] sourceType="module"
  body: ExpressionStatement[0,78]
    expression: CallExpression[0,77]
      callee: FunctionExpression[1,74]
        body: BlockStatement[11,74]
          body[0]: VariableDeclaration[12,38] kind="const"
            declarations: VariableDeclarator[18,37]
              id: Identifier[18,19] name="f"
              init: ArrowFunctionExpression[20,37]
                params: Identifier[20,21] name="x"
                body: BlockStatement[23,37]
                  body[0]: ExpressionStatement[24,28]
                    expression: CallExpression[24,27]
                      callee: Identifier[24,25] name="g"
                  body[1]: ReturnStatement[28,36]
                    argument: Identifier[35,36] name="x"
          body[1]: ExpressionStatement[38,73]
            expression: CallExpression[38,73]
              callee: MemberExpression[38,49]
                object: Identifier[38,45] name="console"
                property: Identifier[46,49] name="log"
              arguments[0]: CallExpression[50,54]
                callee: Identifier[50,51] name="f"
                arguments: Literal[52,53] value=2 raw="2"
              arguments[1]: CallExpression[55,59]
                callee: Identifier[55,56] name="f"
                arguments: Literal[57,58] value=2 raw="2"
              arguments[2]: Identifier[60,72] name="reentryValue"
```

## prints {"mode":"beautify"}: code

```
(
  function() {
    const f =
      x => {
        g();
        return x;
      };
    console.log(f(2), f(2), reentryValue);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){const f=x=>{g();return x};console.log(f(2),f(2),reentryValue)})();
```

## prints {"compress":{"toplevel":true},"mangle":false,"module":false,"sourceType":"script","ecma":2020,"mode":"minify"}: code

```
{let f=x=>(g(),x);console.log(f(2),f(2),reentryValue)}
```

## prints {"mode":"copy"}: code

```
(function(){const f=x=>{g();return x};console.log(f(2),f(2),reentryValue)})();

```
