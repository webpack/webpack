## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,9] )[9,10] {[11,12] case[13,17] num[18,19] :[19,20] var[21,24] name[25,26] =[27,28] num[29,30] ;[30,31] break[32,37] ;[37,38] }[39,40] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: SwitchStatement[0,40]
    discriminant: Identifier[8,9] name="a"
    cases: SwitchCase[13,38]
      test: Literal[18,19] value=1 raw="1"
      consequent[0]: VariableDeclaration[21,31] kind="var"
        declarations: VariableDeclarator[25,30]
          id: Identifier[25,26] name="c"
          init: Literal[29,30] value=2 raw="2"
      consequent[1]: BreakStatement[32,38]
```

## prints {"mode":"beautify"}: code

```
switch (a) {
  case 1:
    var c = 2;
    break;
}
```

## prints {"mode":"minify"}: code

```
switch(a){case 1:var c=2;break}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
if(a===1)var c=2;
```

## prints {"mode":"copy"}: code

```
switch (a) { case 1: var c = 2; break; }

```
