## tokenizes: tokens

```
comment[0,10|2,8|0,2]/* name[11,12] =[13,14] num[15,16] ;[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[11,17]
    expression: AssignmentExpression[11,16] operator="="
      left: Identifier[11,12] name="x"
      right: Literal[15,16] value=1 raw="1"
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
"/* a\r\nb */ x = 1;"
```
