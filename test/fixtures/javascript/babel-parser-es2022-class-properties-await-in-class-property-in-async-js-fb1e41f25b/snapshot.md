## tokenizes: tokens

```
name[0,5] ([6,7] )[7,8] =>[9,11] {[12,13] class[16,21] name[22,23] {[24,25] comment[30,70|32,70|30,32]// name[75,76] =[77,78] name[79,84] +/-[85,86] num[87,89] ;[89,90] }[93,94] }[95,96] end=97
```

## parses: tree

```
Program[0,97] sourceType="script"
  body: ExpressionStatement[0,96]
    expression: ArrowFunctionExpression[0,96] async
      body: BlockStatement[12,96]
        body: ClassDeclaration[16,94]
          id: Identifier[22,23] name="C"
          body: ClassBody[24,94]
            body: PropertyDefinition[75,90]
              key: Identifier[75,76] name="p"
              value: BinaryExpression[79,89] operator="+"
                left: Identifier[79,84] name="await"
                right: Literal[87,89] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (4:8)
```
