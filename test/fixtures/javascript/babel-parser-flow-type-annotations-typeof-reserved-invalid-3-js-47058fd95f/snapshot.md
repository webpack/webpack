## tokenizes: tokens

```
comment[0,8|2,8|0,2]// const[9,14] name[15,16] :[16,17] typeof[18,24] name[25,30] .[30,31] name[31,37] =[38,39] string[40,44|41,43]="hi" ;[44,45] end=46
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
