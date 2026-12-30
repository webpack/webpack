## tokenizes: tokens

```
new[0,3] name[4,7] ([7,8] [[8,9] [[9,10] num[10,11] ,[11,12] num[13,14] ][14,15] ][15,16] )[16,17] ;[17,18] name[19,29] .[29,30] name[30,36] =[37,38] num[39,40] ;[40,41] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body[0]: ExpressionStatement[0,18]
    expression: NewExpression[0,17]
      callee: Identifier[4,7] name="Map"
      arguments: ArrayExpression[8,16]
        elements: ArrayExpression[9,15]
          elements[0]: Literal[10,11] value=1 raw="1"
          elements[1]: Literal[13,14] value=2 raw="2"
  body[1]: ExpressionStatement[19,41]
    expression: AssignmentExpression[19,40] operator="="
      left: MemberExpression[19,36]
        object: Identifier[19,29] name="globalThis"
        property: Identifier[30,36] name="result"
      right: Literal[39,40] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
new Map([[1, 2]]);
globalThis.result = 1;
```

## prints {"mode":"minify"}: code

```
new Map([[1,2]]);globalThis.result=1;
```

## prints {"print":"jsMinify","ecma":2020}: code

```
globalThis.result=1;
```

## prints {"mode":"copy"}: code

```
new Map([[1, 2]]);
globalThis.result = 1;

```
