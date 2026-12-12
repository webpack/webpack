## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[3,5] {[5,6] if[6,8] ([8,9] name[9,10] )[10,11] {[11,12] function[12,20] name[21,22] ([22,23] )[23,24] {[24,25] }[25,26] name[26,27] ([27,28] name[28,29] ,[29,30] name[30,31] )[31,32] }[32,33] }[33,34] )[34,35] ([35,36] )[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: ExpressionStatement[0,37]
    expression: CallExpression[0,37]
      callee: ArrowFunctionExpression[1,34]
        body: BlockStatement[5,34]
          body: IfStatement[6,33]
            test: Identifier[9,10] name="x"
            consequent: BlockStatement[11,33]
              body[0]: FunctionDeclaration[12,26]
                id: Identifier[21,22] name="f"
                body: BlockStatement[24,26]
              body[1]: ExpressionStatement[26,32]
                expression: CallExpression[26,32]
                  callee: Identifier[26,27] name="g"
                  arguments[0]: Identifier[28,29] name="f"
                  arguments[1]: Identifier[30,31] name="f"
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    if (x) {
      function f() {}
      g(f, f);
    }
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{if(x){function f(){}g(f,f)}})();
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":false}: code

```
(()=>{if(x){function f(){}g(f,f)}})();
```

## prints {"mode":"copy"}: code

```
(()=>{if(x){function f(){}g(f,f)}})()
```
