## tokenizes: tokens

```
name[0,1] =[1,2] ([2,3] null[3,7] ?.[7,9] name[9,10] )[10,11] .[11,12] name[12,13] ;[13,14] name[14,15] =[15,16] null[16,20] .[20,21] name[21,22] ?.[22,24] name[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,13] operator="="
      left: Identifier[0,1] name="x"
      right: MemberExpression[2,13]
        object: ChainExpression[3,10]
          expression: MemberExpression[3,10] optional
            object: Literal[3,7] raw="null"
            property: Identifier[9,10] name="a"
        property: Identifier[12,13] name="b"
  body[1]: ExpressionStatement[14,25]
    expression: AssignmentExpression[14,25] operator="="
      left: Identifier[14,15] name="y"
      right: ChainExpression[16,25]
        expression: MemberExpression[16,25] optional
          object: MemberExpression[16,22]
            object: Literal[16,20] raw="null"
            property: Identifier[21,22] name="a"
          property: Identifier[24,25] name="b"
```

## prints {"mode":"beautify"}: code

```
x = (null?.a).b;
y = null.a?.b;
```

## prints {"mode":"minify"}: code

```
x=(null?.a).b;y=null.a?.b;
```

## prints {"mode":"minify","compress":{"toplevel":false}}: code

```
x=(null?.a).b,y=null.a?.b;
```

## prints {"mode":"copy"}: code

```
x=(null?.a).b;y=null.a?.b
```
