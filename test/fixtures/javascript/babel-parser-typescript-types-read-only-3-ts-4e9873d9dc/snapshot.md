## tokenizes: tokens

```
name[0,4] name[5,8] =[9,10] name[11,19] name[20,28] name[29,35] [[35,36] ][36,37] ;[37,38] comment[40,48|42,48|40,42]// end=49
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
