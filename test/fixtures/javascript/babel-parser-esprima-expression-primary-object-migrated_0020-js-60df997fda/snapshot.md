## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,9] false[10,15] ([15,16] name[16,17] )[17,18] {[19,20] name[21,28] =[29,30] name[31,32] }[33,34] }[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ExpressionStatement[0,36]
    expression: AssignmentExpression[0,36] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,36]
        properties: Property[6,34] kind="set"
          key: Identifier[10,15] name="false"
          value: FunctionExpression[15,34]
            params: Identifier[16,17] name="w"
            body: BlockStatement[19,34]
              body: ExpressionStatement[21,32]
                expression: AssignmentExpression[21,32] operator="="
                  left: Identifier[21,28] name="m_false"
                  right: Identifier[31,32] name="w"
```

## prints {"mode":"beautify"}: code

```
x =
  {
    set false(w) {
      m_false = w;
    }
  };
```

## prints {"mode":"minify"}: code

```
x={set false(w){m_false=w}};
```

## prints {"mode":"copy"}: code

```
x = { set false(w) { m_false = w } }
```
