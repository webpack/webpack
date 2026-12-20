## tokenizes: tokens

```
([0,1] {[1,2] name[3,4] ,[4,5] name[6,7] :[7,8] name[9,10] ,[10,11] ...[12,15] name[15,19] }[20,21] =[22,23] name[24,27] )[27,28] ;[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ExpressionStatement[0,29]
    expression: AssignmentExpression[1,27] operator="="
      left: ObjectPattern[1,21]
        properties[0]: Property[3,4] shorthand kind="init"
          key: Identifier[3,4] name="a"
          value: Identifier[3,4] name="a"
        properties[1]: Property[6,10] kind="init"
          key: Identifier[6,7] name="b"
          value: Identifier[9,10] name="c"
        properties[2]: RestElement[12,19]
          argument: Identifier[15,19] name="rest"
      right: Identifier[24,27] name="obj"
```

## prints {"mode":"beautify"}: code

```
({ a, b: c, ...rest } = obj);
```

## prints {"mode":"minify"}: code

```
({a,b:c,...rest}=obj);
```
