## tokenizes: tokens

```
import[0,6] string[7,20|8,19]="./export.js" ;[20,21] import[23,29] name[30,31] name[32,36] string[37,50|38,49]="./export.js" ;[50,51] import[53,59] {[60,61] name[62,63] name[64,66] name[67,68] }[69,70] name[71,75] string[76,92|77,91]="./reexport1.js" ;[92,93] import[95,101] {[102,103] name[104,105] ,[105,106] name[107,108] name[109,111] name[112,113] }[114,115] name[116,120] string[121,137|122,136]="./reexport2.js" ;[137,138] error[143,144]:unterminated-string end=143
```

## parses: tree

```
undefined
```

## parses: errors

```
error[143,144]:unterminated-string
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unterminated string constant (9:3)
```
