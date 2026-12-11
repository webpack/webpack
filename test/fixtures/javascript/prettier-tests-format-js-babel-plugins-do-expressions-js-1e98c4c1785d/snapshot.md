## tokenizes: tokens

```
comment[0,83|2,81|0,2]/* var[85,88] name[89,90] =[91,92] do[93,95] {[96,97] if[98,100] ([101,102] true[102,106] )[106,107] {[108,109] string[110,114|111,113]="hi" ;[114,115] }[116,117] }[118,119] ;[119,120] end=121
```

## parses: tree

```
undefined
```

## parses: errors

```
error[93,95]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (5:8)
```
