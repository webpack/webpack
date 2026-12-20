## tokenizes: tokens

```
num[0,1] ,[1,2] {[3,4] ...[4,7] ([7,8] name[8,9] .[9,10] name[10,11] )[11,12] }[12,13] =[14,15] {[16,17] }[17,18] ;[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: SequenceExpression[0,18]
      expressions[0]: Literal[0,1] value=0 raw="0"
      expressions[1]: AssignmentExpression[3,18] operator="="
        left: ObjectPattern[3,13]
          properties: RestElement[4,12]
            argument: MemberExpression[8,11]
              object: Identifier[8,9] name="a"
              property: Identifier[10,11] name="b"
        right: ObjectExpression[16,18]
```

## prints {"mode":"beautify"}: code

```
0, ({ ...a.b } = {});
```

## prints {"mode":"minify"}: code

```
0,({...a.b}={});
```

## prints {"mode":"copy"}: code

```
0, {...(a.b)} = {};

```
