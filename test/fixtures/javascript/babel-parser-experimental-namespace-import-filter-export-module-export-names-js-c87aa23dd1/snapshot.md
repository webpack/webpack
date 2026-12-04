## tokenizes: tokens

```
export[0,6] {[7,8] default[9,16] ,[16,17] if[18,20] ,[20,21] string[22,35|23,34]="string name" }[36,37] name[38,40] string[41,52|42,51]="string ns" name[53,57] string[58,61|59,60]="x" ;[61,62] end=63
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
