## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,9] name[10,15] ([15,16] )[16,17] {[18,19] return[20,26] name[27,34] }[35,36] ,[36,37] name[38,41] name[42,47] ([47,48] name[48,53] )[53,54] {[55,56] name[57,64] =[65,66] name[67,72] ;[72,73] }[74,75] }[76,77] end=77
```

## parses: tree

```
Program[0,77] sourceType="module"
  body: ExpressionStatement[0,77]
    expression: AssignmentExpression[0,77] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,77]
        properties[0]: Property[6,36] kind="get"
          key: Identifier[10,15] name="width"
          value: FunctionExpression[15,36]
            body: BlockStatement[18,36]
              body: ReturnStatement[20,34]
                argument: Identifier[27,34] name="m_width"
        properties[1]: Property[38,75] kind="set"
          key: Identifier[42,47] name="width"
          value: FunctionExpression[47,75]
            params: Identifier[48,53] name="width"
            body: BlockStatement[55,75]
              body: ExpressionStatement[57,73]
                expression: AssignmentExpression[57,72] operator="="
                  left: Identifier[57,64] name="m_width"
                  right: Identifier[67,72] name="width"
```

## prints {"mode":"beautify"}: code

```
x =
  {
    get width() {
      return m_width;
    },
    set width(width) {
      m_width = width;
    }
  };
```

## prints {"mode":"minify"}: code

```
x={get width(){return m_width},set width(width){m_width=width}};
```

## prints {"mode":"copy"}: code

```
x = { get width() { return m_width }, set width(width) { m_width = width; } }
```
