## tokenizes: tokens

```
new[0,3] name[4,15] ([15,16] num[16,17] ,[17,18] name[19,28] )[28,29] ;[29,30] name[31,41] .[41,42] name[42,48] =[49,50] num[51,52] ;[52,53] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body[0]: ExpressionStatement[0,30]
    expression: NewExpression[0,29]
      callee: Identifier[4,15] name="ArrayBuffer"
      arguments[0]: Literal[16,17] value=4 raw="4"
      arguments[1]: Identifier[19,28] name="undefined"
  body[1]: ExpressionStatement[31,53]
    expression: AssignmentExpression[31,52] operator="="
      left: MemberExpression[31,48]
        object: Identifier[31,41] name="globalThis"
        property: Identifier[42,48] name="result"
      right: Literal[51,52] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
new ArrayBuffer(4, undefined);
globalThis.result = 1;
```

## prints {"mode":"minify"}: code

```
new ArrayBuffer(4,undefined);globalThis.result=1;
```

## prints {"print":"jsMinify","ecma":2020}: code

```
globalThis.result=1;
```

## prints {"mode":"copy"}: code

```
new ArrayBuffer(4, undefined);
globalThis.result = 1;

```
