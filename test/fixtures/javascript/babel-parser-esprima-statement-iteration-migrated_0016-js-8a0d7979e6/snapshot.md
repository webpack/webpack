## tokenizes: tokens

```
for[0,3] ([3,4] name[4,5] =[6,7] num[8,9] ;[9,10] name[11,12] </>/<=/>=[13,14] num[15,17] ;[17,18] name[19,20] ++/--[20,22] )[22,23] name[24,31] ([31,32] name[32,33] )[33,34] ;[34,35] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ForStatement[0,35]
    init: AssignmentExpression[4,9] operator="="
      left: Identifier[4,5] name="x"
      right: Literal[8,9] value=0 raw="0"
    test: BinaryExpression[11,17] operator="<"
      left: Identifier[11,12] name="x"
      right: Literal[15,17] value=42 raw="42"
    update: UpdateExpression[19,22] operator="++"
      argument: Identifier[19,20] name="x"
    body: ExpressionStatement[24,35]
      expression: CallExpression[24,34]
        callee: Identifier[24,31] name="process"
        arguments: Identifier[32,33] name="x"
```

## prints {"mode":"beautify"}: code

```
for (x = 0; x < 42; x++) process(x);
```

## prints {"mode":"minify"}: code

```
for(x=0;x<42;x++)process(x);
```

## prints {"mode":"copy"}: code

```
for(x = 0; x < 42; x++) process(x);

```
