## tokenizes: tokens

```
([0,1] {[1,2] }[2,3] .[3,4] name[4,5] .[5,6] name[6,7] ([7,8] )[8,9] ,[9,10] name[10,11] )[11,12] +/-[12,13] name[13,14] ;[14,15] ([15,16] class[16,21] {[21,22] }[22,23] .[23,24] name[24,25] ([25,26] )[26,27] ,[27,28] name[28,29] )[29,30] +/-[30,31] name[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body[0]: ExpressionStatement[0,15]
    expression: BinaryExpression[0,14] operator="+"
      left: SequenceExpression[1,11]
        expressions[0]: CallExpression[1,9]
          callee: MemberExpression[1,7]
            object: MemberExpression[1,5]
              object: ObjectExpression[1,3]
              property: Identifier[4,5] name="x"
            property: Identifier[6,7] name="y"
        expressions[1]: Identifier[10,11] name="b"
      right: Identifier[13,14] name="c"
  body[1]: ExpressionStatement[15,32]
    expression: BinaryExpression[15,32] operator="+"
      left: SequenceExpression[16,29]
        expressions[0]: CallExpression[16,27]
          callee: MemberExpression[16,25]
            object: ClassExpression[16,23]
              body: ClassBody[21,23]
            property: Identifier[24,25] name="x"
        expressions[1]: Identifier[28,29] name="b"
      right: Identifier[31,32] name="c"
```

## prints {"mode":"beautify"}: code

```
({}.x.y(), b) + c;
((class {}).x(), b) + c;
```

## prints {"mode":"minify"}: code

```
({}.x.y(),b)+c;((class{}).x(),b)+c;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
({}).x.y(),b+c;(class{}).x(),b+c;
```

## prints {"mode":"copy"}: code

```
({}.x.y(),b)+c;(class{}.x(),b)+c
```
