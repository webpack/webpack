## tokenizes: tokens

```
name[0,1] ([1,2] [[2,3] num[3,4] ][4,5] .[5,6] name[6,12] ([12,13] num[13,14] )[14,15] .[15,16] name[16,22] )[22,23] ;[23,24] [[25,26] num[26,27] ][27,28] .[28,29] name[29,35] ([35,36] num[36,37] )[37,38] .[38,39] name[39,45] ;[45,46] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body[0]: ExpressionStatement[0,24]
    expression: CallExpression[0,23]
      callee: Identifier[0,1] name="g"
      arguments: MemberExpression[2,22]
        object: CallExpression[2,15]
          callee: MemberExpression[2,12]
            object: ArrayExpression[2,5]
              elements: Literal[3,4] value=1 raw="1"
            property: Identifier[6,12] name="concat"
          arguments: Literal[13,14] value=2 raw="2"
        property: Identifier[16,22] name="length"
  body[1]: ExpressionStatement[25,46]
    expression: MemberExpression[25,45]
      object: CallExpression[25,38]
        callee: MemberExpression[25,35]
          object: ArrayExpression[25,28]
            elements: Literal[26,27] value=1 raw="1"
          property: Identifier[29,35] name="concat"
        arguments: Literal[36,37] value=2 raw="2"
      property: Identifier[39,45] name="length"
```

## prints {"mode":"beautify"}: code

```
g([1].concat(2).length);
[1].concat(2).length;
```

## prints {"mode":"minify"}: code

```
g([1].concat(2).length);[1].concat(2).length;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
g(2);
```

## prints {"mode":"copy"}: code

```
g([1].concat(2).length);
[1].concat(2).length;

```
