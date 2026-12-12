## tokenizes: tokens

```
comment[0,4|2,4|0,2]// name[6,7] =[8,9] num[10,11] ;[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[6,12]
    expression: AssignmentExpression[6,11] operator="="
      left: Identifier[6,7] name="x"
      right: Literal[10,11] value=1 raw="1"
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
"// a\r\nx = 1;"
```
