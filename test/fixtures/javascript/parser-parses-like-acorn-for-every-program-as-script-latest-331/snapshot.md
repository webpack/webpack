## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,7] ([7,8] )[8,9] {[10,11] ([12,13] )[13,14] =>[15,17] super[18,23] .[23,24] name[24,25] }[26,27] }[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ExpressionStatement[0,29]
    expression: AssignmentExpression[0,29] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,29]
        properties: Property[6,27] method kind="init"
          key: Identifier[6,7] name="m"
          value: FunctionExpression[7,27]
            body: BlockStatement[10,27]
              body: ExpressionStatement[12,25]
                expression: ArrowFunctionExpression[12,25] expression
                  body: MemberExpression[18,25]
                    object: Super[18,23]
                    property: Identifier[24,25] name="x"
```

## prints {"mode":"beautify"}: code

```
x =
  {
    m() {
      () => super.x;
    }
  };
```

## prints {"mode":"minify"}: code

```
x={m(){()=>super.x}};
```

## prints {"mode":"copy"}: code

```
x = { m() { () => super.x } }
```
