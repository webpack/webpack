## tokenizes: tokens

```
name[0,1] =[2,3] num[4,5] ;[5,6] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: AssignmentExpression[0,5] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,5] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
x = 1;
```

## prints {"mode":"minify"}: code

```
x=1;
```

## prints {"mode":"copy"}: code

```
x = 1;﻿
```
