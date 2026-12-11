## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,9] null[10,14] ([14,15] name[15,16] )[16,17] {[18,19] name[20,26] =[27,28] name[29,30] }[31,32] }[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: ExpressionStatement[0,34]
    expression: AssignmentExpression[0,34] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,34]
        properties: Property[6,32] kind="set"
          key: Identifier[10,14] name="null"
          value: FunctionExpression[14,32]
            params: Identifier[15,16] name="w"
            body: BlockStatement[18,32]
              body: ExpressionStatement[20,30]
                expression: AssignmentExpression[20,30] operator="="
                  left: Identifier[20,26] name="m_null"
                  right: Identifier[29,30] name="w"
```

## prints {"mode":"beautify"}: code

```
x =
  {
    set null(w) {
      m_null = w;
    }
  };
```

## prints {"mode":"minify"}: code

```
x={set null(w){m_null=w}};
```

## prints {"mode":"copy"}: code

```
x = { set null(w) { m_null = w } }
```
