## tokenizes: tokens

```
switch[0,6] ([6,7] num[7,8] )[8,9] {[10,11] case[14,18] num[19,20] :[20,21] for[22,25] ([25,26] name[26,31] name[32,33] =[34,35] name[36,39] ([39,40] )[40,41] ;[41,42] ;[42,43] )[43,44] ;[44,45] }[46,47] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: SwitchStatement[0,47]
    discriminant: Literal[7,8] value=1 raw="1"
    cases: SwitchCase[14,45]
      test: Literal[19,20] value=1 raw="1"
      consequent: ForStatement[22,45]
        init: VariableDeclaration[26,41] kind="using"
          declarations: VariableDeclarator[32,41]
            id: Identifier[32,33] name="x"
            init: CallExpression[36,41]
              callee: Identifier[36,39] name="bar"
        body: EmptyStatement[44,45]
```

## prints {"mode":"beautify"}: code

```
switch (1) {
  case 1:
    for (using x = bar(); ;) ;
}
```

## prints {"mode":"minify"}: code

```
switch(1){case 1:for(using x=bar();;);}
```

## prints {"mode":"copy"}: code

```
switch(1) {
  case 1: for(using x = bar();;);
}

```
