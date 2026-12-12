## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ??[6,8] name[9,10] ;[10,11] name[12,13] =[14,15] name[16,17] ?.[17,19] name[19,20] ?.[20,22] [[22,23] name[23,24] ][24,25] ?.[25,27] ([27,28] name[28,29] )[29,30] ;[30,31] name[32,33] =[34,35] name[36,37] ?.[37,39] name[39,40] .[40,41] name[41,42] ([42,43] )[43,44] ;[44,45] name[46,47] =[48,49] ([50,51] name[51,52] ?.[52,54] name[54,55] )[55,56] .[56,57] name[57,58] ;[58,59] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body[0]: ExpressionStatement[0,11]
    expression: AssignmentExpression[0,10] operator="="
      left: Identifier[0,1] name="x"
      right: LogicalExpression[4,10] operator="??"
        left: Identifier[4,5] name="a"
        right: Identifier[9,10] name="b"
  body[1]: ExpressionStatement[12,31]
    expression: AssignmentExpression[12,30] operator="="
      left: Identifier[12,13] name="x"
      right: ChainExpression[16,30]
        expression: CallExpression[16,30] optional
          callee: MemberExpression[16,25] computed optional
            object: MemberExpression[16,20] optional
              object: Identifier[16,17] name="a"
              property: Identifier[19,20] name="b"
            property: Identifier[23,24] name="c"
          arguments: Identifier[28,29] name="d"
  body[2]: ExpressionStatement[32,45]
    expression: AssignmentExpression[32,44] operator="="
      left: Identifier[32,33] name="x"
      right: ChainExpression[36,44]
        expression: CallExpression[36,44]
          callee: MemberExpression[36,42]
            object: MemberExpression[36,40] optional
              object: Identifier[36,37] name="a"
              property: Identifier[39,40] name="b"
            property: Identifier[41,42] name="c"
  body[3]: ExpressionStatement[46,59]
    expression: AssignmentExpression[46,58] operator="="
      left: Identifier[46,47] name="x"
      right: MemberExpression[50,58]
        object: ChainExpression[51,55]
          expression: MemberExpression[51,55] optional
            object: Identifier[51,52] name="a"
            property: Identifier[54,55] name="b"
        property: Identifier[57,58] name="c"
```

## prints {"mode":"beautify"}: code

```
x = a ?? b;
x = a?.b?.[c]?.(d);
x = a?.b.c();
x = (a?.b).c;
```

## prints {"mode":"minify"}: code

```
x=a??b;x=a?.b?.[c]?.(d);x=a?.b.c();x=(a?.b).c;
```

## prints {"mode":"copy"}: code

```
x = a ?? b; x = a?.b?.[c]?.(d); x = a?.b.c(); x = (a?.b).c;
```
