## tokenizes: tokens

```
comment[0,19|2,19|0,2]#! name[20,21] =[22,23] num[24,25] ;[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExpressionStatement[20,26]
    expression: AssignmentExpression[20,25] operator="="
      left: Identifier[20,21] name="x"
      right: Literal[24,25] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
#!/usr/bin/env node
x = 1;
```

## prints {"mode":"minify"}: code

```
#!/usr/bin/env node
x=1;
```
