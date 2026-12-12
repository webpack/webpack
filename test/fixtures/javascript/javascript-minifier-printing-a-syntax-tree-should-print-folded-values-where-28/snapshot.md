## tokenizes: tokens

```
name[0,6] ([6,7] ([7,8] )[8,9] =>[10,12] {[13,14] var[15,18] name[19,20] =[21,22] num[23,25] ;[25,26] return[27,33] name[34,35] +/-[36,37] name[38,39] }[40,41] )[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: ExpressionStatement[0,42]
    expression: CallExpression[0,42]
      callee: Identifier[0,6] name="define"
      arguments: ArrowFunctionExpression[7,41]
        body: BlockStatement[13,41]
          body[0]: VariableDeclaration[15,26] kind="var"
            declarations: VariableDeclarator[19,25]
              id: Identifier[19,20] name="w"
              init: Literal[23,25] value=42 raw="42"
          body[1]: ReturnStatement[27,39]
            argument: BinaryExpression[34,39] operator="+"
              left: Identifier[34,35] name="w"
              right: Identifier[38,39] name="l"
```

## prints {"mode":"beautify"}: code

```
define(
  () => {
    var w = 42;
    return w + l;
  }
);
```

## prints {"mode":"minify"}: code

```
define(()=>{var w=42;return w+l});
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
define(()=>42+l);
```

## prints {"mode":"copy"}: code

```
define(() => { var w = 42; return w + l })
```
