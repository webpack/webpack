## tokenizes: tokens

```
if[0,2] ([3,4] typeof[4,10] name[11,12] ==/!=/===/!==[13,16] string[17,28|18,27]="undefined" )[28,29] name[30,31] ([31,32] )[32,33] ;[33,34] if[35,37] ([38,39] !/~[39,40] name[40,41] )[41,42] name[43,45] ([45,46] num[46,47] )[47,48] ;[48,49] if[50,52] ([53,54] name[54,55] instanceof[56,66] name[67,68] )[68,69] name[70,72] ([72,73] num[73,74] )[74,75] ;[75,76] end=76
```

## parses: tree

```
Program[0,76] sourceType="module"
  body[0]: IfStatement[0,34]
    test: BinaryExpression[4,28] operator="==="
      left: UnaryExpression[4,12] prefix operator="typeof"
        argument: Identifier[11,12] name="a"
      right: Literal[17,28] value="undefined" raw="'undefined'"
    consequent: ExpressionStatement[30,34]
      expression: CallExpression[30,33]
        callee: Identifier[30,31] name="x"
  body[1]: IfStatement[35,49]
    test: UnaryExpression[39,41] prefix operator="!"
      argument: Identifier[40,41] name="a"
    consequent: ExpressionStatement[43,49]
      expression: CallExpression[43,48]
        callee: Identifier[43,45] name="fn"
        arguments: Literal[46,47] value=1 raw="1"
  body[2]: IfStatement[50,76]
    test: BinaryExpression[54,68] operator="instanceof"
      left: Identifier[54,55] name="a"
      right: Identifier[67,68] name="b"
    consequent: ExpressionStatement[70,76]
      expression: CallExpression[70,75]
        callee: Identifier[70,72] name="fn"
        arguments: Literal[73,74] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
if (typeof a === "undefined") x();
if (!a) fn(1);
if (a instanceof b) fn(2);
```

## prints {"mode":"minify"}: code

```
if(typeof a==="undefined")x();if(!a)fn(1);if(a instanceof b)fn(2);
```

## prints {"mode":"copy"}: code

```
if (typeof a === 'undefined') x(); if (!a) fn(1); if (a instanceof b) fn(2);
```
