## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,9] name[10,15] ([15,16] )[16,17] {[18,19] return[20,26] name[27,34] }[35,36] }[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: ExpressionStatement[0,38]
    expression: AssignmentExpression[0,38] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,38]
        properties: Property[6,36] kind="get"
          key: Identifier[10,15] name="width"
          value: FunctionExpression[15,36]
            body: BlockStatement[18,36]
              body: ReturnStatement[20,34]
                argument: Identifier[27,34] name="m_width"
```

## prints {"mode":"beautify"}: code

```
x =
  {
    get width() {
      return m_width;
    }
  };
```

## prints {"mode":"minify"}: code

```
x={get width(){return m_width}};
```

## prints {"mode":"copy"}: code

```
x = { get width() { return m_width } }
```
