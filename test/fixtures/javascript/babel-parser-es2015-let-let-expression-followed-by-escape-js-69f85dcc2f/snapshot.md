## tokenizes: tokens

```
num[0,1] +/-[2,3] name[4,7] name[8,44]="ɵResourceLoaderImpl_BaseFactory" end=45
```

## parses: tree

```
Program[0,45] sourceType="script"
  body[0]: ExpressionStatement[0,7]
    expression: BinaryExpression[0,7] operator="+"
      left: Literal[0,1] value=1 raw="1"
      right: Identifier[4,7] name="let"
  body[1]: ExpressionStatement[8,44]
    expression: Identifier[8,44] name="ɵResourceLoaderImpl_BaseFactory"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:4)
```
