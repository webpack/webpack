## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,9] )[9,10] {[11,12] case[13,17] num[18,19] :[19,20] while[21,26] ([27,28] name[28,29] )[29,30] if[31,33] ([34,35] name[35,36] )[36,37] name[38,39] ([39,40] )[40,41] ;[41,42] }[43,44] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: SwitchStatement[0,44]
    discriminant: Identifier[8,9] name="a"
    cases: SwitchCase[13,42]
      test: Literal[18,19] value=3 raw="3"
      consequent: WhileStatement[21,42]
        test: Identifier[28,29] name="x"
        body: IfStatement[31,42]
          test: Identifier[35,36] name="y"
          consequent: ExpressionStatement[38,42]
            expression: CallExpression[38,41]
              callee: Identifier[38,39] name="z"
```

## prints {"mode":"beautify"}: code

```
switch (a) {
  case 3:
    while (x) if (y) z();
}
```

## prints {"mode":"minify"}: code

```
switch(a){case 3:while(x)if(y)z()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
if(a===3)for(;x;)y&&z();
```

## prints {"mode":"copy"}: code

```
switch (a) { case 3: while (x) if (y) z(); }

```
