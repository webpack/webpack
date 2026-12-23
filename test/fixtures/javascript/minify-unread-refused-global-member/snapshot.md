## tokenizes: tokens

```
name[0,5] .[5,6] name[6,12] ;[12,13] name[14,20] .[20,21] name[21,30] ;[30,31] name[32,37] .[37,38] name[38,42] ;[42,43] name[44,48] .[48,49] name[49,52] ;[52,53] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body[0]: ExpressionStatement[0,13]
    expression: MemberExpression[0,12]
      object: Identifier[0,5] name="Array"
      property: Identifier[6,12] name="caller"
  body[1]: ExpressionStatement[14,31]
    expression: MemberExpression[14,30]
      object: Identifier[14,20] name="Object"
      property: Identifier[21,30] name="arguments"
  body[2]: ExpressionStatement[32,43]
    expression: MemberExpression[32,42]
      object: Identifier[32,37] name="Array"
      property: Identifier[38,42] name="from"
  body[3]: ExpressionStatement[44,53]
    expression: MemberExpression[44,52]
      object: Identifier[44,48] name="Math"
      property: Identifier[49,52] name="max"
```

## prints {"mode":"beautify"}: code

```
Array.caller;
Object.arguments;
Array.from;
Math.max;
```

## prints {"mode":"minify"}: code

```
Array.caller;Object.arguments;Array.from;Math.max;
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
Array.caller,Object.arguments;
```

## prints {"mode":"copy"}: code

```
Array.caller;
Object.arguments;
Array.from;
Math.max;

```
