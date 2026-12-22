## tokenizes: tokens

```
if[0,2] ([2,3] !/~[3,4] ([4,5] num[5,6] ,[6,7] name[7,8] )[8,9] )[9,10] name[10,11] ([11,12] )[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: IfStatement[0,13]
    test: UnaryExpression[3,9] prefix operator="!"
      argument: SequenceExpression[5,8]
        expressions[0]: Literal[5,6] value=0 raw="0"
        expressions[1]: Identifier[7,8] name="x"
    consequent: ExpressionStatement[10,13]
      expression: CallExpression[10,13]
        callee: Identifier[10,11] name="y"
```

## prints {"mode":"beautify"}: code

```
if (!(0, x)) y();
```

## prints {"mode":"minify"}: code

```
if(!(0,x))y();
```

## prints {"mode":"copy"}: code

```
if(!(0,x))y()
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
x||y();
```
