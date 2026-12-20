## tokenizes: tokens

```
if[0,2] ([3,4] !/~[4,5] ([5,6] num[6,7] </>/<=/>=[8,9] name[10,18] )[18,19] )[19,20] name[21,22] ([22,23] )[23,24] ;[24,25] name[26,27] ([27,28] !/~[28,29] name[29,32] )[32,33] ;[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body[0]: IfStatement[0,25]
    test: UnaryExpression[4,19] prefix operator="!"
      argument: BinaryExpression[6,18] operator="<"
        left: Literal[6,7] value=1 raw="1"
        right: Identifier[10,18] name="Infinity"
    consequent: ExpressionStatement[21,25]
      expression: CallExpression[21,24]
        callee: Identifier[21,22] name="t"
  body[1]: ExpressionStatement[26,34]
    expression: CallExpression[26,33]
      callee: Identifier[26,27] name="g"
      arguments: UnaryExpression[28,32] prefix operator="!"
        argument: Identifier[29,32] name="NaN"
```

## prints {"mode":"beautify"}: code

```
if (!(1 < Infinity)) t();
g(!NaN);
```

## prints {"mode":"minify"}: code

```
if(!(1<Infinity))t();g(!NaN);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
g(!0);
```

## prints {"mode":"minify","compress":{"global_defs":{"Infinity":0,"NaN":1}},"mangle":false}: code

```
t(),g(!1);
```

## prints {"mode":"copy"}: code

```
if (!(1 < Infinity)) t(); g(!NaN);
```
