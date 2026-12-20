## tokenizes: tokens

```
for[0,3] ([3,4] name[4,5] =[6,7] num[8,9] ;[9,10] name[11,12] </>/<=/>=[13,14] num[15,17] ;[17,18] name[19,20] ++/--[20,22] )[22,23] ;[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ForStatement[0,24]
    init: AssignmentExpression[4,9] operator="="
      left: Identifier[4,5] name="x"
      right: Literal[8,9] value=0 raw="0"
    test: BinaryExpression[11,17] operator="<"
      left: Identifier[11,12] name="x"
      right: Literal[15,17] value=42 raw="42"
    update: UpdateExpression[19,22] operator="++"
      argument: Identifier[19,20] name="x"
    body: EmptyStatement[23,24]
```

## prints {"mode":"beautify"}: code

```
for (x = 0; x < 42; x++) ;
```

## prints {"mode":"minify"}: code

```
for(x=0;x<42;x++);
```

## prints {"mode":"copy"}: code

```
for(x = 0; x < 42; x++);

```
