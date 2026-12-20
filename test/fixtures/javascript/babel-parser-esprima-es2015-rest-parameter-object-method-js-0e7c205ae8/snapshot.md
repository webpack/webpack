## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,7] :[7,8] function[9,17] ([17,18] name[18,19] ,[19,20] ...[21,24] name[24,25] )[25,26] {[27,28] }[28,29] }[30,31] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ExpressionStatement[0,31]
    expression: AssignmentExpression[0,31] operator="="
      left: Identifier[0,1] name="o"
      right: ObjectExpression[4,31]
        properties: Property[6,29] kind="init"
          key: Identifier[6,7] name="f"
          value: FunctionExpression[9,29]
            params[0]: Identifier[18,19] name="a"
            params[1]: RestElement[21,25]
              argument: Identifier[24,25] name="b"
            body: BlockStatement[27,29]
```

## prints {"mode":"beautify"}: code

```
o = { f: function (a, ...b) {} };
```

## prints {"mode":"minify"}: code

```
o={f:function(a,...b){}};
```

## prints {"mode":"copy"}: code

```
o = { f: function(a, ...b) {} }

```
