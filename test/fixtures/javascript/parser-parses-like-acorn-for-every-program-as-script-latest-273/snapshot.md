## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,7] :[7,8] num[9,10] }[11,12] ?.[12,14] name[14,15] ;[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: AssignmentExpression[0,15] operator="="
      left: Identifier[0,1] name="x"
      right: ChainExpression[4,15]
        expression: MemberExpression[4,15] optional
          object: ObjectExpression[4,12]
            properties: Property[6,10] kind="init"
              key: Identifier[6,7] name="a"
              value: Literal[9,10] value=1 raw="1"
          property: Identifier[14,15] name="a"
```

## prints {"mode":"beautify"}: code

```
x = { a: 1 }?.a;
```

## prints {"mode":"minify"}: code

```
x={a:1}?.a;
```
