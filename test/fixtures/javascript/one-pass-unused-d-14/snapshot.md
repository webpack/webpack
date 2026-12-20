## tokenizes: tokens

```
name[0,10] .[10,11] name[11,17] [[17,18] name[18,24] .[24,25] name[25,36] ][36,37] =[38,39] name[40,41] ;[41,42] [[43,44] ][44,45] instanceof[46,56] name[57,63] ;[63,64] num[65,66] instanceof[67,77] name[78,83] ;[83,84] end=85
```

## parses: tree

```
Program[0,85] sourceType="module"
  body[0]: ExpressionStatement[0,42]
    expression: AssignmentExpression[0,41] operator="="
      left: MemberExpression[0,37] computed
        object: MemberExpression[0,17]
          object: Identifier[0,10] name="globalThis"
          property: Identifier[11,17] name="Object"
        property: MemberExpression[18,36]
          object: Identifier[18,24] name="Symbol"
          property: Identifier[25,36] name="hasInstance"
      right: Identifier[40,41] name="h"
  body[1]: ExpressionStatement[43,64]
    expression: BinaryExpression[43,63] operator="instanceof"
      left: ArrayExpression[43,45]
      right: Identifier[57,63] name="Object"
  body[2]: ExpressionStatement[65,84]
    expression: BinaryExpression[65,83] operator="instanceof"
      left: Literal[65,66] value=1 raw="1"
      right: Identifier[78,83] name="Array"
```

## prints {"mode":"beautify"}: code

```
globalThis.Object[Symbol.hasInstance] = h;
[] instanceof Object;
1 instanceof Array;
```

## prints {"mode":"minify"}: code

```
globalThis.Object[Symbol.hasInstance]=h;[]instanceof Object;1 instanceof Array;
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
globalThis.Object[Symbol.hasInstance]=h,[]instanceof Object,1 instanceof Array;
```

## prints {"mode":"copy"}: code

```
globalThis.Object[Symbol.hasInstance] = h;
[] instanceof Object;
1 instanceof Array;

```
