## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,9] num[10,12] ([12,13] name[13,14] )[14,15] {[16,17] name[18,24] =[25,26] name[27,28] }[29,30] }[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ExpressionStatement[0,32]
    expression: AssignmentExpression[0,32] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,32]
        properties: Property[6,30] kind="set"
          key: Literal[10,12] value=10 raw="10"
          value: FunctionExpression[12,30]
            params: Identifier[13,14] name="w"
            body: BlockStatement[16,30]
              body: ExpressionStatement[18,28]
                expression: AssignmentExpression[18,28] operator="="
                  left: Identifier[18,24] name="m_null"
                  right: Identifier[27,28] name="w"
```

## prints {"mode":"beautify"}: code

```
x =
  {
    set 10(w) {
      m_null = w;
    }
  };
```

## prints {"mode":"minify"}: code

```
x={set 10(w){m_null=w}};
```

## prints {"mode":"copy"}: code

```
x = { set 10(w) { m_null = w } }
```
