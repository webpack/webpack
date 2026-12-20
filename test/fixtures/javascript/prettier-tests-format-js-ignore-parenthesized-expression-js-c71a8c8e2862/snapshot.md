## tokenizes: tokens

```
comment[0,18|2,18|0,2]// ([19,20] name[20,21] =[22,23] num[24,25] )[25,26] ;[26,27] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ExpressionStatement[19,27]
    expression: AssignmentExpression[20,25] operator="="
      left: Identifier[20,21] name="a"
      right: Literal[24,25] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
a = 1;
```

## prints {"mode":"minify"}: code

```
a=1;
```

## prints {"mode":"copy"}: code

```
// prettier-ignore
(a = 1);

```
