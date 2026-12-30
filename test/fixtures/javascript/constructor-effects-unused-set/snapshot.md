## tokenizes: tokens

```
new[0,3] name[4,7] ([7,8] [[8,9] num[9,10] ][10,11] )[11,12] ;[12,13] name[14,24] .[24,25] name[25,31] =[32,33] num[34,35] ;[35,36] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body[0]: ExpressionStatement[0,13]
    expression: NewExpression[0,12]
      callee: Identifier[4,7] name="Set"
      arguments: ArrayExpression[8,11]
        elements: Literal[9,10] value=1 raw="1"
  body[1]: ExpressionStatement[14,36]
    expression: AssignmentExpression[14,35] operator="="
      left: MemberExpression[14,31]
        object: Identifier[14,24] name="globalThis"
        property: Identifier[25,31] name="result"
      right: Literal[34,35] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
new Set([1]);
globalThis.result = 1;
```

## prints {"mode":"minify"}: code

```
new Set([1]);globalThis.result=1;
```

## prints {"print":"jsMinify","ecma":2020}: code

```
globalThis.result=1;
```

## prints {"mode":"copy"}: code

```
new Set([1]);
globalThis.result = 1;

```
