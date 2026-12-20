## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] import[7,13] ([13,14] string[14,19|15,18]="./a" )[19,20] ;[20,21] else[22,26] import[27,33] ([33,34] string[34,39|35,38]="./b" )[39,40] ;[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: IfStatement[0,41]
    test: Identifier[4,5] name="a"
    consequent: ExpressionStatement[7,21]
      expression: ImportExpression[7,20]
        source: Literal[14,19] value="./a" raw="\"./a\""
    alternate: ExpressionStatement[27,41]
      expression: ImportExpression[27,40]
        source: Literal[34,39] value="./b" raw="\"./b\""
```

## prints {"mode":"beautify"}: code

```
if (a) import("./a"); else import("./b");
```

## prints {"mode":"minify"}: code

```
if(a)import("./a");else import("./b");
```
