## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[3,5] {[5,6] if[6,8] ([8,9] name[9,10] )[10,11] return[11,17] ;[17,18] name[18,19] ([19,20] )[20,21] }[21,22] )[22,23] ([23,24] )[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExpressionStatement[0,25]
    expression: CallExpression[0,25]
      callee: ArrowFunctionExpression[1,22]
        body: BlockStatement[5,22]
          body[0]: IfStatement[6,18]
            test: Identifier[9,10] name="x"
            consequent: ReturnStatement[11,18]
          body[1]: ExpressionStatement[18,21]
            expression: CallExpression[18,21]
              callee: Identifier[18,19] name="g"
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    if (x) return;
    g();
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{if(x)return;g()})();
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":false}: code

```
x||g();
```

## prints {"mode":"copy"}: code

```
(()=>{if(x)return;g()})()
```
