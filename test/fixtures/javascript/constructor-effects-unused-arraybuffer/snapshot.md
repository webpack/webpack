## tokenizes: tokens

```
new[0,3] name[4,15] ([15,16] num[16,17] )[17,18] ;[18,19] name[20,30] .[30,31] name[31,37] =[38,39] num[40,41] ;[41,42] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body[0]: ExpressionStatement[0,19]
    expression: NewExpression[0,18]
      callee: Identifier[4,15] name="ArrayBuffer"
      arguments: Literal[16,17] value=4 raw="4"
  body[1]: ExpressionStatement[20,42]
    expression: AssignmentExpression[20,41] operator="="
      left: MemberExpression[20,37]
        object: Identifier[20,30] name="globalThis"
        property: Identifier[31,37] name="result"
      right: Literal[40,41] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
new ArrayBuffer(4);
globalThis.result = 1;
```

## prints {"mode":"minify"}: code

```
new ArrayBuffer(4);globalThis.result=1;
```

## prints {"print":"jsMinify","ecma":2020}: code

```
globalThis.result=1;
```

## prints {"mode":"copy"}: code

```
new ArrayBuffer(4);
globalThis.result = 1;

```
