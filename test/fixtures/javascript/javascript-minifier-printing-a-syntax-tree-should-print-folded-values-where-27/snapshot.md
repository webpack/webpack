## tokenizes: tokens

```
name[0,1] ([1,2] ([2,3] )[3,4] =>[5,7] {[8,9] var[10,13] name[14,15] =[16,17] {[18,19] }[19,20] ;[20,21] return[22,28] name[29,30] .[30,31] name[31,32] +/-[33,34] num[35,36] }[37,38] )[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ExpressionStatement[0,39]
    expression: CallExpression[0,39]
      callee: Identifier[0,1] name="f"
      arguments: ArrowFunctionExpression[2,38]
        body: BlockStatement[8,38]
          body[0]: VariableDeclaration[10,21] kind="var"
            declarations: VariableDeclarator[14,20]
              id: Identifier[14,15] name="o"
              init: ObjectExpression[18,20]
          body[1]: ReturnStatement[22,36]
            argument: BinaryExpression[29,36] operator="+"
              left: MemberExpression[29,32]
                object: Identifier[29,30] name="o"
                property: Identifier[31,32] name="a"
              right: Literal[35,36] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
f(
  () => {
    var o = {};
    return o.a + 1;
  }
);
```

## prints {"mode":"minify"}: code

```
f(()=>{var o={};return o.a+1});
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
f(()=>NaN);
```

## prints {"mode":"copy"}: code

```
f(() => { var o = {}; return o.a + 1 })
```
