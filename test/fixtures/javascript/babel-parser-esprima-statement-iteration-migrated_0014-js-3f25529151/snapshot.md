## tokenizes: tokens

```
for[0,3] ([3,4] name[4,5] =[6,7] num[8,9] ;[9,10] name[11,12] </>/<=/>=[13,14] num[15,17] ;[17,18] )[18,19] ;[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ForStatement[0,20]
    init: AssignmentExpression[4,9] operator="="
      left: Identifier[4,5] name="x"
      right: Literal[8,9] value=0 raw="0"
    test: BinaryExpression[11,17] operator="<"
      left: Identifier[11,12] name="x"
      right: Literal[15,17] value=42 raw="42"
    body: EmptyStatement[19,20]
```

## prints {"mode":"beautify"}: code

```
for (x = 0; x < 42;) ;
```

## prints {"mode":"minify"}: code

```
for(x=0;x<42;);
```

## prints {"mode":"copy"}: code

```
for(x = 0; x < 42;);

```
