## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] .[6,7] name[7,8] .[9,10] name[10,11] ;[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: AssignmentExpression[0,11] operator="="
      left: Identifier[0,1] name="x"
      right: MemberExpression[4,11]
        object: MemberExpression[4,8]
          object: Identifier[4,5] name="a"
          property: Identifier[7,8] name="b"
        property: Identifier[10,11] name="c"
```

## prints {"mode":"beautify"}: code

```
x = a.b.c;
```

## prints {"mode":"minify"}: code

```
x=a.b.c;
```

## prints {"mode":"copy"}: code

```
x = a
.b
.c;
```
