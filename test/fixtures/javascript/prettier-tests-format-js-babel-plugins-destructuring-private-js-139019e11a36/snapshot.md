## tokenizes: tokens

```
comment[0,97|2,95|0,2]/* class[99,104] name[105,112] {[113,114] privateId[115,117|116,117]="x" =[118,119] num[120,121] ;[121,122] name[123,129] ([129,130] )[130,131] {[132,133] const[134,139] {[140,141] privateId[142,144|143,144]="x" :[144,145] name[146,147] }[148,149] =[150,151] this[152,156] ;[156,157] }[158,159] }[160,161] end=162
```

## parses: tree

```
undefined
```

## parses: errors

```
error[142,144]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (5:43)
```
