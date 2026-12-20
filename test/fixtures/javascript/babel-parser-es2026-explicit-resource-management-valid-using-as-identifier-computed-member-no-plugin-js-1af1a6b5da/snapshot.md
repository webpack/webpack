## tokenizes: tokens

```
name[0,5] [[6,7] name[7,8] ][8,9] =[10,11] num[12,13] ;[13,14] for[15,18] ([19,20] name[20,25] [[26,27] name[27,28] ][28,29] name[30,32] [[33,34] ][34,35] )[35,36] ;[36,37] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,13] operator="="
      left: MemberExpression[0,9] computed
        object: Identifier[0,5] name="using"
        property: Identifier[7,8] name="x"
      right: Literal[12,13] value=0 raw="0"
  body[1]: ForOfStatement[15,37]
    left: MemberExpression[20,29] computed
      object: Identifier[20,25] name="using"
      property: Identifier[27,28] name="x"
    right: ArrayExpression[33,35]
    body: EmptyStatement[36,37]
```

## prints {"mode":"beautify"}: code

```
using[x] = 0;
for (using[x] of []) ;
```

## prints {"mode":"minify"}: code

```
using[x]=0;for(using[x]of[]);
```

## prints {"mode":"copy"}: code

```
using [x] = 0;
for (using [x] of []);

```
