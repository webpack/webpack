## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,9] if[10,12] ([12,13] name[13,14] )[14,15] {[16,17] name[18,22] =[23,24] name[25,26] }[27,28] }[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ExpressionStatement[0,30]
    expression: AssignmentExpression[0,30] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,30]
        properties: Property[6,28] kind="set"
          key: Identifier[10,12] name="if"
          value: FunctionExpression[12,28]
            params: Identifier[13,14] name="w"
            body: BlockStatement[16,28]
              body: ExpressionStatement[18,26]
                expression: AssignmentExpression[18,26] operator="="
                  left: Identifier[18,22] name="m_if"
                  right: Identifier[25,26] name="w"
```

## prints {"mode":"beautify"}: code

```
x =
  {
    set if(w) {
      m_if = w;
    }
  };
```

## prints {"mode":"minify"}: code

```
x={set if(w){m_if=w}};
```

## prints {"mode":"copy"}: code

```
x = { set if(w) { m_if = w } }
```
