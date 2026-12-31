## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,9] )[9,10] {[11,12] case[17,21] num[22,23] :[23,24] break[33,38] ;[38,39] comment[44,56|46,56|44,46]// }[57,58] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body: SwitchStatement[0,58]
    discriminant: Identifier[8,9] name="a"
    cases: SwitchCase[17,39]
      test: Literal[22,23] value=1 raw="1"
      consequent: BreakStatement[33,39]
```

## prints {"mode":"beautify"}: code

```
switch (a) {
  case 1:
    break;
}
```

## prints {"mode":"minify"}: code

```
switch(a){case 1:break}
```

## prints {"mode":"copy"}: code

```
switch (a) {
    case 1:
        break;
    //no default
}

```
