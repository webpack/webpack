## tokenizes: tokens

```
name[0,12] ([12,13] string[13,16|14,15]="1" ,[16,17] num[18,21] .[21,22] name[22,29] ([29,30] num[30,31] )[31,32] ,[32,33] string[34,50|35,49]="0.5.toFixed(0)" )[50,51] ;[51,52] name[53,65] ([65,66] string[66,70|67,69]="-1" ,[70,71] ([72,73] +/-[73,74] num[74,77] )[77,78] .[78,79] name[79,86] ([86,87] num[87,88] )[88,89] ,[89,90] string[91,110|92,109]="(-0.5).toFixed(0)" )[110,111] ;[111,112] end=113
```

## parses: tree

```
Program[0,113] sourceType="module"
  body[0]: ExpressionStatement[0,52]
    expression: CallExpression[0,51]
      callee: Identifier[0,12] name="assertEquals"
      arguments[0]: Literal[13,16] value="1" raw="\"1\""
      arguments[1]: CallExpression[18,32]
        callee: MemberExpression[18,29]
          object: Literal[18,21] value=0.5 raw="0.5"
          property: Identifier[22,29] name="toFixed"
        arguments: Literal[30,31] value=0 raw="0"
      arguments[2]: Literal[34,50] value="0.5.toFixed(0)" raw="\"0.5.toFixed(0)\""
  body[1]: ExpressionStatement[53,112]
    expression: CallExpression[53,111]
      callee: Identifier[53,65] name="assertEquals"
      arguments[0]: Literal[66,70] value="-1" raw="\"-1\""
      arguments[1]: CallExpression[72,89]
        callee: MemberExpression[72,86]
          object: UnaryExpression[73,77] prefix operator="-"
            argument: Literal[74,77] value=0.5 raw="0.5"
          property: Identifier[79,86] name="toFixed"
        arguments: Literal[87,88] value=0 raw="0"
      arguments[2]: Literal[91,110] value="(-0.5).toFixed(0)" raw="\"(-0.5).toFixed(0)\""
```

## prints {"mode":"beautify"}: code

```
assertEquals("1", .5.toFixed(0), "0.5.toFixed(0)");
assertEquals("-1", (-.5).toFixed(0), "(-0.5).toFixed(0)");
```

## prints {"mode":"minify"}: code

```
assertEquals("1",.5.toFixed(0),"0.5.toFixed(0)");assertEquals("-1",(-.5).toFixed(0),"(-0.5).toFixed(0)");
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"ecma":2020}: code

```
assertEquals(`1`,`1`,`0.5.toFixed(0)`);assertEquals(`-1`,`-1`,`(-0.5).toFixed(0)`);
```

## prints {"mode":"copy"}: code

```
assertEquals("1", 0.5.toFixed(0), "0.5.toFixed(0)");
assertEquals("-1", (-0.5).toFixed(0), "(-0.5).toFixed(0)");

```
