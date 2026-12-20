## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,7] :[7,8] num[9,10] ,[10,11] name[12,13] :[13,14] num[15,16] }[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: AssignmentExpression[0,18] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,18]
        properties[0]: Property[6,10] kind="init"
          key: Identifier[6,7] name="x"
          value: Literal[9,10] value=1 raw="1"
        properties[1]: Property[12,16] kind="init"
          key: Identifier[12,13] name="x"
          value: Literal[15,16] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
x = { x: 1, x: 2 };
```

## prints {"mode":"minify"}: code

```
x={x:1,x:2};
```

## prints {"mode":"copy"}: code

```
x = { x: 1, x: 2 }
```
