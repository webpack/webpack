## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,7] ,[7,8] name[9,10] }[11,12] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: AssignmentExpression[0,12] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,12]
        properties[0]: Property[6,7] shorthand kind="init"
          key: Identifier[6,7] name="y"
          value: Identifier[6,7] name="y"
        properties[1]: Property[9,10] shorthand kind="init"
          key: Identifier[9,10] name="z"
          value: Identifier[9,10] name="z"
```

## prints {"mode":"beautify"}: code

```
x = { y: y, z: z };
```

## prints {"mode":"minify"}: code

```
x={y:y,z:z};
```

## prints {"mode":"copy"}: code

```
x = { y, z }

```
