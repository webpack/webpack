## tokenizes: tokens

```
[[0,1] name[1,2] =[3,4] name[5,6] ][6,7] =[8,9] name[10,11] ;[11,12] ([13,14] {[14,15] name[16,17] =[18,19] name[20,21] }[22,23] =[24,25] name[26,27] )[27,28] ;[28,29] for[30,33] ([34,35] [[35,36] name[36,37] =[38,39] name[40,41] ][41,42] name[43,45] name[46,47] )[47,48] ;[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body[0]: ExpressionStatement[0,12]
    expression: AssignmentExpression[0,11] operator="="
      left: ArrayPattern[0,7]
        elements: AssignmentPattern[1,6]
          left: Identifier[1,2] name="a"
          right: Identifier[5,6] name="b"
      right: Identifier[10,11] name="c"
  body[1]: ExpressionStatement[13,29]
    expression: AssignmentExpression[14,27] operator="="
      left: ObjectPattern[14,23]
        properties: Property[16,21] shorthand kind="init"
          key: Identifier[16,17] name="d"
          value: AssignmentPattern[16,21]
            left: Identifier[16,17] name="d"
            right: Identifier[20,21] name="e"
      right: Identifier[26,27] name="f"
  body[2]: ForOfStatement[30,49]
    left: ArrayPattern[35,42]
      elements: AssignmentPattern[36,41]
        left: Identifier[36,37] name="g"
        right: Identifier[40,41] name="h"
    right: Identifier[46,47] name="i"
    body: EmptyStatement[48,49]
```

## prints {"mode":"beautify"}: code

```
[a = b] = c;
({ d = e } = f);
for ([g = h] of i) ;
```

## prints {"mode":"minify"}: code

```
[a=b]=c;({d=e}=f);for([g=h]of i);
```

## prints {"mode":"copy"}: code

```
[a = b] = c; ({ d = e } = f); for ([g = h] of i);
```
