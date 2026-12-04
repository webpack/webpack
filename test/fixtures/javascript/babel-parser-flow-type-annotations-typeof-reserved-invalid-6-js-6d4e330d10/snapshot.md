## tokenizes: tokens

```
comment[0,8|2,8|0,2]// const[9,14] name[15,16] :[16,17] typeof[18,24] name[25,26] .[26,27] name[27,41]="interface" =[42,43] string[44,48|45,47]="hi" ;[48,49] end=50
```

## parses: tree

```
undefined
```

## parses: errors

```
error[16,17]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:7)
```
