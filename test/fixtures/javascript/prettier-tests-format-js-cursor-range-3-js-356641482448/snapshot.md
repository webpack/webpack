## tokenizes: tokens

```
name[0,19] ([21,22] num[23,24] ,[26,27] num[27,28] )[28,29] name[35,54] ([58,59] num[59,60] ,[62,63] num[63,64] ,[64,65] )[68,69] name[75,94] ([96,97] num[97,98] ,[98,99] num[100,102] ,[104,105] )[105,106] end=111
```

## parses: tree

```
Program[0,111] sourceType="module"
  body[0]: ExpressionStatement[0,29]
    expression: CallExpression[0,29]
      callee: Identifier[0,19] name="thisWontBeFormatted"
      arguments[0]: Literal[23,24] value=1 raw="1"
      arguments[1]: Literal[27,28] value=3 raw="3"
  body[1]: ExpressionStatement[35,69]
    expression: CallExpression[35,69]
      callee: Identifier[35,54] name="thisWillBeFormatted"
      arguments[0]: Literal[59,60] value=2 raw="2"
      arguments[1]: Literal[63,64] value=3 raw="3"
  body[2]: ExpressionStatement[75,106]
    expression: CallExpression[75,106]
      callee: Identifier[75,94] name="thisWontBeFormatted"
      arguments[0]: Literal[97,98] value=2 raw="2"
      arguments[1]: Literal[100,102] value=90 raw="90"
```

## prints {"mode":"beautify"}: code

```
thisWontBeFormatted(1, 3);

thisWillBeFormatted(2, 3);

thisWontBeFormatted(2, 90);
```

## prints {"mode":"minify"}: code

```
thisWontBeFormatted(1,3);thisWillBeFormatted(2,3);thisWontBeFormatted(2,90);
```

## prints {"mode":"copy"}: code

```
thisWontBeFormatted  ( 1  ,3)

    thisWillBeFormatted    (2  ,3,   )

    thisWontBeFormatted  (2, 90  ,)
    
```
