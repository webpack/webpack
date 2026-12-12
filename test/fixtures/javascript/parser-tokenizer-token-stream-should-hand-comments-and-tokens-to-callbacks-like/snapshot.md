## tokenizes: tokens

```
comment[0,7|2,5|0,2]/* name[8,9] comment[10,14|12,14|10,12]// =[15,16] num[17,18] ;[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[8,19]
    expression: AssignmentExpression[8,18] operator="="
      left: Identifier[8,9] name="x"
      right: Literal[17,18] value=1 raw="1"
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
/* a */ x // b
= 1;
```
