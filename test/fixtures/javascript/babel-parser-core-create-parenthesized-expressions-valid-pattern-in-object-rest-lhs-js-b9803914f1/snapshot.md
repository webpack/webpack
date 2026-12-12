## tokenizes: tokens

```
num[0,1] ,[1,2] {[3,4] ...[4,7] ([7,8] name[8,9] )[9,10] }[10,11] =[12,13] {[14,15] }[15,16] ;[16,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: SequenceExpression[0,16]
      expressions[0]: Literal[0,1] value=0 raw="0"
      expressions[1]: AssignmentExpression[3,16] operator="="
        left: ObjectPattern[3,11]
          properties: RestElement[4,10]
            argument: Identifier[8,9] name="a"
        right: ObjectExpression[14,16]
```

## prints {"mode":"beautify"}: code

```
0, ({ ...a } = {});
```

## prints {"mode":"minify"}: code

```
0,({...a}={});
```

## prints {"mode":"copy"}: code

```
0, {...(a)} = {};

```
