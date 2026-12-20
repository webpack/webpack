## tokenizes: tokens

```
name[1,2] =[3,4] num[5,6] ;[6,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[1,7]
    expression: AssignmentExpression[1,6] operator="="
      left: Identifier[1,2] name="x"
      right: Literal[5,6] value=1 raw="1"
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
﻿x = 1;
```
