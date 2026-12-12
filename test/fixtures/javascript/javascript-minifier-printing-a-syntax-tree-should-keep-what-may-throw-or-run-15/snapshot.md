## tokenizes: tokens

```
name[0,8] =[9,10] num[11,12] ;[12,13] if[14,16] ([17,18] !/~[18,19] ([19,20] num[20,21] </>/<=/>=[22,23] name[24,32] )[32,33] )[33,34] name[35,36] ([36,37] )[37,38] ;[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body[0]: ExpressionStatement[0,13]
    expression: AssignmentExpression[0,12] operator="="
      left: Identifier[0,8] name="Infinity"
      right: Literal[11,12] value=0 raw="0"
  body[1]: IfStatement[14,39]
    test: UnaryExpression[18,33] prefix operator="!"
      argument: BinaryExpression[20,32] operator="<"
        left: Literal[20,21] value=1 raw="1"
        right: Identifier[24,32] name="Infinity"
    consequent: ExpressionStatement[35,39]
      expression: CallExpression[35,38]
        callee: Identifier[35,36] name="t"
```

## prints {"mode":"beautify"}: code

```
Infinity = 0;
if (!(1 < Infinity)) t();
```

## prints {"mode":"minify"}: code

```
Infinity=0;if(!(1<Infinity))t();
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
Infinity=0,1<Infinity||t();
```

## prints {"mode":"copy"}: code

```
Infinity = 0; if (!(1 < Infinity)) t();
```
