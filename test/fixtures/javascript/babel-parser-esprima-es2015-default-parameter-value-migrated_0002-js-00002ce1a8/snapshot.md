## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,7] :[7,8] function[9,17] ([17,18] name[18,19] =[19,20] num[20,21] )[21,22] {[23,24] }[24,25] }[26,27] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ExpressionStatement[0,27]
    expression: AssignmentExpression[0,27] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,27]
        properties: Property[6,25] kind="init"
          key: Identifier[6,7] name="f"
          value: FunctionExpression[9,25]
            params: AssignmentPattern[18,21]
              left: Identifier[18,19] name="a"
              right: Literal[20,21] value=1 raw="1"
            body: BlockStatement[23,25]
```

## prints {"mode":"beautify"}: code

```
x = { f: function (a = 1) {} };
```

## prints {"mode":"minify"}: code

```
x={f:function(a=1){}};
```

## prints {"mode":"copy"}: code

```
x = { f: function(a=1) {} }

```
