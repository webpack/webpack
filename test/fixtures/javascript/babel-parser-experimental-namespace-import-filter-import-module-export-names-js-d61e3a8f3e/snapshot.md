## tokenizes: tokens

```
import[0,6] {[7,8] default[9,16] ,[16,17] if[18,20] ,[20,21] string[22,35|23,34]="string name" }[36,37] name[38,40] name[41,43] name[44,48] string[49,52|50,51]="x" ;[52,53] end=54
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,16]:unexpected-keyword
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected keyword 'default' (1:9)
```
