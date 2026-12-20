## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,7] :[7,8] name[9,10] ,[10,11] name[12,13] :[13,14] function[15,23] ([24,25] )[25,26] {[27,28] }[28,29] }[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ExpressionStatement[0,31]
    expression: AssignmentExpression[0,31] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,31]
        properties[0]: Property[6,10] kind="init"
          key: Identifier[6,7] name="a"
          value: Identifier[9,10] name="a"
        properties[1]: Property[12,29] kind="init"
          key: Identifier[12,13] name="b"
          value: FunctionExpression[15,29]
            body: BlockStatement[27,29]
```

## prints {"mode":"beautify"}: code

```
x = { a: a, b: function () {} };
```

## prints {"mode":"minify"}: code

```
x={a:a,b:function(){}};
```

## prints {"mode":"minify","ecma":6,"compress":{}}: code

```
x={a,b:function(){}};
```

## prints {"mode":"minify","ecma":5,"compress":{}}: code

```
x={a:a,b:function(){}};
```

## prints {"mode":"copy"}: code

```
x = { a: a, b: function () {} }
```
