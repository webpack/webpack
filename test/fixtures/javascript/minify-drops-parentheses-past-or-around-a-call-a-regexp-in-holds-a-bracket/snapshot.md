## tokenizes: tokens

```
if[0,2] ([3,4] !/~[4,5] name[5,10] )[10,11] name[12,18] ([18,19] regexp[19,22|20,21]=/}/ )[22,23] ;[23,24] if[25,27] ([28,29] !/~[29,30] name[30,34] )[34,35] name[36,41] ([41,42] regexp[42,49|43,48]=/[\]}]/ ,[49,50] name[51,55] )[55,56] ;[56,57] if[58,60] ([61,62] !/~[62,63] name[63,67] )[67,68] name[69,75] ([75,76] name[76,77] /[78,79] name[80,81] ,[81,82] regexp[83,87|84,86]=/\)/ .[87,88] name[88,94] )[94,95] ;[95,96] end=97
```

## parses: tree

```
Program[0,97] sourceType="module"
  body[0]: IfStatement[0,24]
    test: UnaryExpression[4,10] prefix operator="!"
      argument: Identifier[5,10] name="ready"
    consequent: ExpressionStatement[12,24]
      expression: CallExpression[12,23]
        callee: Identifier[12,18] name="report"
        arguments: Literal[19,22] raw="/}/"
  body[1]: IfStatement[25,57]
    test: UnaryExpression[29,34] prefix operator="!"
      argument: Identifier[30,34] name="done"
    consequent: ExpressionStatement[36,57]
      expression: CallExpression[36,56]
        callee: Identifier[36,41] name="check"
        arguments[0]: Literal[42,49] raw="/[\\]}]/"
        arguments[1]: Identifier[51,55] name="flag"
  body[2]: IfStatement[58,96]
    test: UnaryExpression[62,67] prefix operator="!"
      argument: Identifier[63,67] name="seen"
    consequent: ExpressionStatement[69,96]
      expression: CallExpression[69,95]
        callee: Identifier[69,75] name="record"
        arguments[0]: BinaryExpression[76,81] operator="/"
          left: Identifier[76,77] name="a"
          right: Identifier[80,81] name="b"
        arguments[1]: MemberExpression[83,94]
          object: Literal[83,87] raw="/\\)/"
          property: Identifier[88,94] name="source"
```

## prints {"mode":"beautify"}: code

```
if (!ready) report(/}/);
if (!done) check(/[\]}]/, flag);
if (!seen) record(a / b, /\)/.source);
```

## prints {"mode":"minify"}: code

```
if(!ready)report(/}/);if(!done)check(/[\]}]/,flag);if(!seen)record(a/b,/\)/.source);
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":false}}: code

```
ready||report(/}/),done||check(/[\]}]/,flag),seen||record(a/b,"\\)");
```

## prints {"mode":"copy"}: code

```
if (!ready) report(/}/);
if (!done) check(/[\]}]/, flag);
if (!seen) record(a / b, /\)/.source);

```
