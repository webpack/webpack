## tokenizes: tokens

```
name[0,4] name[5,8] =[9,10] false[11,16] ;[16,17] name[18,22] name[23,27] =[28,29] true[30,34] ;[34,35] name[36,40] name[41,45] =[46,47] string[48,56|49,55]="string" ;[56,57] name[58,62] name[63,67] =[68,69] num[70,73] ;[73,74] name[75,79] name[80,84] =[85,86] num[87,92] ;[92,93] name[94,98] name[99,103] =[104,105] +/-[106,107] num[107,110] ;[110,111] name[112,116] name[117,121] =[122,123] +/-[124,125] num[125,130] ;[130,131] end=132
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,8]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:5)
```
