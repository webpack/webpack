## tokenizes: tokens

```
if[0,2] ([3,4] false[4,9] )[9,10] {[11,12] name[17,18] :[18,19] name[20,23] comment[24,30|26,30|24,26]// {[35,36] }[36,37] }[38,39] end=40
```

## parses: tree

```
Program[0,40] sourceType="script"
  body: IfStatement[0,39]
    test: Literal[4,9] value=false raw="false"
    consequent: BlockStatement[11,39]
      body[0]: LabeledStatement[17,23]
        label: Identifier[17,18] name="L"
        body: ExpressionStatement[20,23]
          expression: Identifier[20,23] name="let"
      body[1]: BlockStatement[35,37]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (2:7)
```
