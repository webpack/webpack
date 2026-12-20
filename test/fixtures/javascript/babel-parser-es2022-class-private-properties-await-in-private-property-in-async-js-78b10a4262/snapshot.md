## tokenizes: tokens

```
name[0,5] ([6,7] )[7,8] =>[9,11] {[12,13] class[16,21] name[22,23] {[24,25] comment[30,70|32,70|30,32]// privateId[75,77|76,77]="p" =[78,79] name[80,85] +/-[86,87] num[88,90] ;[90,91] }[94,95] }[96,97] end=98
```

## parses: tree

```
Program[0,98] sourceType="script"
  body: ExpressionStatement[0,97]
    expression: ArrowFunctionExpression[0,97] async
      body: BlockStatement[12,97]
        body: ClassDeclaration[16,95]
          id: Identifier[22,23] name="C"
          body: ClassBody[24,95]
            body: PropertyDefinition[75,91]
              key: PrivateIdentifier[75,77] name="p"
              value: BinaryExpression[80,90] operator="+"
                left: Identifier[80,85] name="await"
                right: Literal[88,90] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (4:9)
```
