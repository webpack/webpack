## tokenizes: tokens

```
name[0,1] .[1,2] name[2,3] _=[4,6] name[7,8] ;[8,9] name[10,11] .[11,12] name[12,13] ++/--[13,15] ;[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body[0]: ExpressionStatement[0,9]
    expression: AssignmentExpression[0,8] operator="+="
      left: MemberExpression[0,3]
        object: Identifier[0,1] name="a"
        property: Identifier[2,3] name="b"
      right: Identifier[7,8] name="c"
  body[1]: ExpressionStatement[10,16]
    expression: UpdateExpression[10,15] operator="++"
      argument: MemberExpression[10,13]
        object: Identifier[10,11] name="a"
        property: Identifier[12,13] name="b"
```

## prints {"mode":"beautify"}: code

```
a.b += c;
a.b++;
```

## prints {"mode":"minify"}: code

```
a.b+=c;a.b++;
```

## prints {"mode":"copy"}: code

```
a.b += c; a.b++;
```
