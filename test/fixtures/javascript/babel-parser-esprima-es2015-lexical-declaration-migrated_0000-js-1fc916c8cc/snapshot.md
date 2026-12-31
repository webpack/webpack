## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,14] )[14,15] {[16,17] case[18,22] num[23,25] :[25,26] name[27,30] name[31,32] =[33,34] num[35,37] ;[37,38] break[39,44] ;[44,45] }[46,47] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: SwitchStatement[0,47]
    discriminant: Identifier[8,14] name="answer"
    cases: SwitchCase[18,45]
      test: Literal[23,25] value=42 raw="42"
      consequent[0]: VariableDeclaration[27,38] kind="let"
        declarations: VariableDeclarator[31,37]
          id: Identifier[31,32] name="t"
          init: Literal[35,37] value=42 raw="42"
      consequent[1]: BreakStatement[39,45]
```

## prints {"mode":"beautify"}: code

```
switch (answer) {
  case 42:
    let t = 42;
    break;
}
```

## prints {"mode":"minify"}: code

```
switch(answer){case 42:let t=42;break}
```

## prints {"mode":"copy"}: code

```
switch (answer) { case 42: let t = 42; break; }

```
