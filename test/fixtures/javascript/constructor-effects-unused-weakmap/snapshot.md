## tokenizes: tokens

```
new[0,3] name[4,11] ([11,12] [[12,13] [[13,14] {[14,15] }[15,16] ,[16,17] num[18,19] ][19,20] ][20,21] )[21,22] ;[22,23] name[24,34] .[34,35] name[35,41] =[42,43] num[44,45] ;[45,46] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body[0]: ExpressionStatement[0,23]
    expression: NewExpression[0,22]
      callee: Identifier[4,11] name="WeakMap"
      arguments: ArrayExpression[12,21]
        elements: ArrayExpression[13,20]
          elements[0]: ObjectExpression[14,16]
          elements[1]: Literal[18,19] value=1 raw="1"
  body[1]: ExpressionStatement[24,46]
    expression: AssignmentExpression[24,45] operator="="
      left: MemberExpression[24,41]
        object: Identifier[24,34] name="globalThis"
        property: Identifier[35,41] name="result"
      right: Literal[44,45] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
new WeakMap([[{}, 1]]);
globalThis.result = 1;
```

## prints {"mode":"minify"}: code

```
new WeakMap([[{},1]]);globalThis.result=1;
```

## prints {"print":"jsMinify","ecma":2020}: code

```
globalThis.result=1;
```

## prints {"mode":"copy"}: code

```
new WeakMap([[{}, 1]]);
globalThis.result = 1;

```
