## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,9] )[9,10] {[11,12] case[13,17] num[18,19] :[19,20] {[21,22] name[23,28] name[29,30] =[31,32] name[33,34] ;[34,35] }[36,37] }[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: SwitchStatement[0,39]
    discriminant: Identifier[8,9] name="a"
    cases: SwitchCase[13,37]
      test: Literal[18,19] value=1 raw="1"
      consequent: BlockStatement[21,37]
        body: VariableDeclaration[23,35] kind="using"
          declarations: VariableDeclarator[29,34]
            id: Identifier[29,30] name="x"
            init: Identifier[33,34] name="y"
```

## prints {"mode":"beautify"}: code

```
switch (a) {
  case 1:
  {
    using x = y;
  }
}
```

## prints {"mode":"minify"}: code

```
switch(a){case 1:{using x=y}}
```

## prints {"mode":"copy"}: code

```
switch (a) { case 1: { using x = y; } }
```
