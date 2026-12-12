## tokenizes: tokens

```
([0,1] {[1,2] name[2,3] =[4,5] num[6,7] }[7,8] =[9,10] name[11,14] )[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: AssignmentExpression[1,14] operator="="
      left: ObjectPattern[1,8]
        properties: Property[2,7] shorthand kind="init"
          key: Identifier[2,3] name="x"
          value: AssignmentPattern[2,7]
            left: Identifier[2,3] name="x"
            right: Literal[6,7] value=0 raw="0"
      right: Identifier[11,14] name="obj"
```

## prints {"mode":"beautify"}: code

```
({ x = 0 } = obj);
```

## prints {"mode":"minify"}: code

```
({x=0}=obj);
```

## prints {"mode":"copy"}: code

```
({x = 0} = obj)
```
