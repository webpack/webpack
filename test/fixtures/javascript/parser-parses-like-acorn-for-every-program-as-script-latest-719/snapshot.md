## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,7] :[7,8] function[9,17] ([18,19] )[19,20] {[21,22] }[22,23] }[24,25] ;[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExpressionStatement[0,26]
    expression: AssignmentExpression[0,25] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,25]
        properties: Property[6,23] kind="init"
          key: Identifier[6,7] name="a"
          value: FunctionExpression[9,23]
            body: BlockStatement[21,23]
```

## prints {"mode":"beautify"}: code

```
x = { a: function () {} };
```

## prints {"mode":"minify"}: code

```
x={a:function(){}};
```

## prints {"mode":"copy"}: code

```
x = { a: function () {} };
```
