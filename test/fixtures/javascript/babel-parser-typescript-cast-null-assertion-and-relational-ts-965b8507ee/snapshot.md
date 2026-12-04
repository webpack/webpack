## tokenizes: tokens

```
name[0,1] .[1,2] name[2,3] !/~[3,4] </>/<=/>=[5,6] name[7,8] .[8,9] name[9,10] !/~[10,11] ;[11,12] end=13
```

## parses: tree

```
undefined
```

## parses: errors

```
error[3,4]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:3)
```
