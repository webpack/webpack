## tokenizes: tokens

```
string[0,3|1,2]="a" string[4,7|5,6]="b" string[8,15|9,14]="it's" string[16,21|17,20]="q\"" end=21
```

## parses: tree

```
undefined
```

## parses: errors

```
error[4,7]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:4)
```
