## tokenizes: tokens

```
name[0,1] =[1,2] name[2,3] .[3,4] name[4,5] end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,5]
    expression: AssignmentExpression[0,5] operator="="
      left: Identifier[0,1] name="a"
      right: MemberExpression[2,5]
        object: Identifier[2,3] name="b"
        property: Identifier[4,5] name="c"
```

## prints {"mode":"beautify"}: code

```
a = b.c;
```

## prints {"mode":"minify"}: code

```
a=b.c;
```

## prints {"mode":"copy"}: code

```
a=b.c
```
