## tokenizes: tokens

```
if[0,2] ([3,4] !/~[4,5] name[5,6] )[6,7] if[8,10] ([11,12] !/~[12,13] name[13,14] )[14,15] if[16,18] ([19,20] !/~[20,21] name[21,22] )[22,23] name[24,27] ([27,28] )[28,29] ;[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: IfStatement[0,30]
    test: UnaryExpression[4,6] prefix operator="!"
      argument: Identifier[5,6] name="a"
    consequent: IfStatement[8,30]
      test: UnaryExpression[12,14] prefix operator="!"
        argument: Identifier[13,14] name="b"
      consequent: IfStatement[16,30]
        test: UnaryExpression[20,22] prefix operator="!"
          argument: Identifier[21,22] name="c"
        consequent: ExpressionStatement[24,30]
          expression: CallExpression[24,29]
            callee: Identifier[24,27] name="hit"
```

## prints {"mode":"beautify"}: code

```
if (!a) if (!b) if (!c) hit();
```

## prints {"mode":"minify"}: code

```
if(!a)if(!b)if(!c)hit();
```

## prints {"mode":"copy"}: code

```
if (!a) if (!b) if (!c) hit();

```

## prints {"mode":"minify","mangle":false}: code

```
a||b||c||hit();
```
