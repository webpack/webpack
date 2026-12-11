## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[3,5] {[5,6] var[6,9] name[10,11] =[11,12] num[12,13] ;[13,14] name[14,15] ([15,16] name[16,17] )[17,18] }[18,19] )[19,20] ([20,21] )[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: CallExpression[0,22]
      callee: ArrowFunctionExpression[1,19]
        body: BlockStatement[5,19]
          body[0]: VariableDeclaration[6,14] kind="var"
            declarations: VariableDeclarator[10,13]
              id: Identifier[10,11] name="a"
              init: Literal[12,13] value=1 raw="1"
          body[1]: ExpressionStatement[14,18]
            expression: CallExpression[14,18]
              callee: Identifier[14,15] name="g"
              arguments: Identifier[16,17] name="a"
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    var a = 1;
    g(a);
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{var a=1;g(a)})();
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":false}: code

```
g(1);
```

## prints {"mode":"copy"}: code

```
(()=>{var a=1;g(a)})()
```
