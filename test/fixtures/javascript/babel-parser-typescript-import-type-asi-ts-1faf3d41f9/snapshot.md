## tokenizes: tokens

```
import[0,6] name[7,11] name[12,13] =[14,15] name[16,23] ([23,24] string[24,27|25,26]="A" )[27,28] ;[28,29] import[31,37] name[38,42] name[43,44] =[45,46] name[47,54] ([54,55] string[55,58|56,57]="a" )[58,59] ;[59,60] export[62,68] import[69,75] name[76,80] name[81,82] =[83,84] name[85,92] ([92,93] string[93,96|94,95]="B" )[96,97] ;[97,98] export[100,106] import[107,113] name[114,118] name[119,120] =[121,122] name[123,130] ([130,131] string[131,134|132,133]="b" )[134,135] ;[135,136] end=137
```

## parses: tree

```
undefined
```

## parses: errors

```
error[12,13]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:0)
```
