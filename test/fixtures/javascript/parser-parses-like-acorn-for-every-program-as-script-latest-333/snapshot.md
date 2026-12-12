## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,9] name[10,11] ([11,12] )[12,13] {[14,15] super[16,21] .[21,22] name[22,23] }[24,25] }[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExpressionStatement[0,27]
    expression: AssignmentExpression[0,27] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,27]
        properties: Property[6,25] kind="get"
          key: Identifier[10,11] name="m"
          value: FunctionExpression[11,25]
            body: BlockStatement[14,25]
              body: ExpressionStatement[16,23]
                expression: MemberExpression[16,23]
                  object: Super[16,21]
                  property: Identifier[22,23] name="x"
```

## prints {"mode":"beautify"}: code

```
x =
  {
    get m() {
      super.x;
    }
  };
```

## prints {"mode":"minify"}: code

```
x={get m(){super.x}};
```

## prints {"mode":"copy"}: code

```
x = { get m() { super.x } }
```
