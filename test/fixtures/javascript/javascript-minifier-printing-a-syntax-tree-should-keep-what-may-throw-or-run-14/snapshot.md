## tokenizes: tokens

```
if[0,2] ([3,4] !/~[4,5] ([5,6] num[6,7] </>/<=/>=[8,9] name[10,18] )[18,19] )[19,20] name[21,22] ([22,23] )[23,24] ;[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: IfStatement[0,25]
    test: UnaryExpression[4,19] prefix operator="!"
      argument: BinaryExpression[6,18] operator="<"
        left: Literal[6,7] value=1 raw="1"
        right: Identifier[10,18] name="Infinity"
    consequent: ExpressionStatement[21,25]
      expression: CallExpression[21,24]
        callee: Identifier[21,22] name="t"
```

## prints {"mode":"beautify"}: code

```
if (!(1 < Infinity)) t();
```

## prints {"mode":"minify"}: code

```
if(!(1<Infinity))t();
```
