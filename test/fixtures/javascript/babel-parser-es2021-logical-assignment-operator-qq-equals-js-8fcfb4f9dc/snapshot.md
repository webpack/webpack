## tokenizes: tokens

```
name[0,1] _=[2,5] name[6,7] ;[7,8] name[9,12] .[12,13] name[13,14] _=[15,18] name[19,20] ;[20,21] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body[0]: ExpressionStatement[0,8]
    expression: AssignmentExpression[0,7] operator="??="
      left: Identifier[0,1] name="a"
      right: Identifier[6,7] name="b"
  body[1]: ExpressionStatement[9,21]
    expression: AssignmentExpression[9,20] operator="??="
      left: MemberExpression[9,14]
        object: Identifier[9,12] name="obj"
        property: Identifier[13,14] name="a"
      right: Identifier[19,20] name="b"
```

## prints {"mode":"beautify"}: code

```
a ??= b;
obj.a ??= b;
```

## prints {"mode":"minify"}: code

```
a??=b;obj.a??=b;
```

## prints {"mode":"copy"}: code

```
a ??= b;
obj.a ??= b;

```
