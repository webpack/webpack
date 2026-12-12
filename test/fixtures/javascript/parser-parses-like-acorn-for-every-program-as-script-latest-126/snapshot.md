## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,7] ([7,8] )[8,9] {[10,11] super[12,17] .[17,18] name[18,19] }[20,21] }[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: AssignmentExpression[0,23] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,23]
        properties: Property[6,21] method kind="init"
          key: Identifier[6,7] name="m"
          value: FunctionExpression[7,21]
            body: BlockStatement[10,21]
              body: ExpressionStatement[12,19]
                expression: MemberExpression[12,19]
                  object: Super[12,17]
                  property: Identifier[18,19] name="x"
```

## prints {"mode":"beautify"}: code

```
x =
  {
    m() {
      super.x;
    }
  };
```

## prints {"mode":"minify"}: code

```
x={m(){super.x}};
```

## prints {"mode":"copy"}: code

```
x = { m() { super.x } }
```
