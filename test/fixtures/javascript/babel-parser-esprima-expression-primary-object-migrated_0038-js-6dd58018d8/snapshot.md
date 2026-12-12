## tokenizes: tokens

```
([0,1] {[1,2] name[2,5] name[6,7] ([7,8] name[8,9] =[9,10] num[10,11] )[11,12] {[12,13] }[13,14] }[14,15] )[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: ObjectExpression[1,15]
      properties: Property[2,14] kind="set"
        key: Identifier[6,7] name="x"
        value: FunctionExpression[7,14]
          params: AssignmentPattern[8,11]
            left: Identifier[8,9] name="a"
            right: Literal[10,11] value=0 raw="0"
          body: BlockStatement[12,14]
```

## prints {"mode":"beautify"}: code

```
({ set x(a = 0) {} });
```

## prints {"mode":"minify"}: code

```
({set x(a=0){}});
```

## prints {"mode":"copy"}: code

```
({set x(a=0){}})
```
