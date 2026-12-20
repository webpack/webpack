## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] .[5,6] name[6,7] .[7,8] name[8,9] .[9,10] name[10,11] .[11,12] name[12,13] .[13,14] name[14,15] .[15,16] name[16,17] .[17,18] name[18,19] ;[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: AssignmentExpression[0,19] operator="="
      left: Identifier[0,1] name="x"
      right: MemberExpression[4,19]
        object: MemberExpression[4,17]
          object: MemberExpression[4,15]
            object: MemberExpression[4,13]
              object: MemberExpression[4,11]
                object: MemberExpression[4,9]
                  object: MemberExpression[4,7]
                    object: Identifier[4,5] name="a"
                    property: Identifier[6,7] name="b"
                  property: Identifier[8,9] name="c"
                property: Identifier[10,11] name="d"
              property: Identifier[12,13] name="e"
            property: Identifier[14,15] name="f"
          property: Identifier[16,17] name="g"
        property: Identifier[18,19] name="h"
```

## prints {"mode":"beautify"}: code

```
x = a.b.c.d.e.f.g.h;
```

## prints {"mode":"minify"}: code

```
x=a.b.c.d.e.f.g.h;
```
