## tokenizes: tokens

```
([0,1] class[1,6] {[6,7] [[7,8] string[8,11|9,10]="x" ][11,12] =[12,13] name[13,18] ([18,19] num[19,20] )[20,21] ;[21,22] name[22,28] [[28,29] string[29,32|30,31]="y" ][32,33] =[33,34] num[34,35] ;[35,36] [[36,37] num[37,38] ][38,39] ([39,40] )[40,41] {[41,42] }[42,43] name[43,49] [[49,50] num[50,52]=1n ][52,53] ;[53,54] [[54,55] null[55,59] ][59,60] ([60,61] )[61,62] {[62,63] }[63,64] }[64,65] )[65,66] end=66
```

## parses: tree

```
Program[0,66] sourceType="module"
  body: ExpressionStatement[0,66]
    expression: ClassExpression[1,65]
      body: ClassBody[6,65]
        body[0]: PropertyDefinition[7,22] computed
          key: Literal[8,11] value="x" raw="\"x\""
          value: CallExpression[13,21]
            callee: Identifier[13,18] name="alert"
            arguments: Literal[19,20] value=1 raw="1"
        body[1]: PropertyDefinition[22,36] computed static
          key: Literal[29,32] value="y" raw="\"y\""
          value: Literal[34,35] value=2 raw="2"
        body[2]: MethodDefinition[36,43] computed kind="method"
          key: Literal[37,38] value=1 raw="1"
          value: FunctionExpression[39,43]
            body: BlockStatement[41,43]
        body[3]: PropertyDefinition[43,54] computed static
          key: Literal[50,52] value=1n raw="1n"
        body[4]: MethodDefinition[54,64] computed kind="method"
          key: Literal[55,59] raw="null"
          value: FunctionExpression[60,64]
            body: BlockStatement[62,64]
```

## prints {"mode":"beautify"}: code

```
(
  class {
    ["x"]=alert(1);
    static ["y"]=2;
    [1]() {}
    static [1n];
    [null]() {}
  }
);
```

## prints {"mode":"minify"}: code

```
(class{["x"]=alert(1);static["y"]=2;[1](){}static[1n];[null](){}});
```

## prints {"mode":"copy"}: code

```
(class{["x"]=alert(1);static["y"]=2;[1](){}static[1n];[null](){}})
```
