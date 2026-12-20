## tokenizes: tokens

```
import[0,6] {[7,8] string[11,18|12,17]="foo11" ,[18,19] string[22,29|23,28]="foo12" ,[29,30] string[33,45|34,44]="foo21" ,[45,46] string[49,61|50,60]="foo22" }[62,63] name[64,66] name[67,69] name[70,74] string[75,80|76,79]="foo" end=81
```

## parses: tree

```
undefined
```

## parses: errors

```
error[11,18]:invalid-lhs-binding
```

## prints {"mode":"beautify"}: code

```
throws: Binding rvalue (2:2)
```
