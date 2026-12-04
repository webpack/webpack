## tokenizes: tokens

```
name[0,1] ;[1,2] return[3,9] ;[9,10] end=10
```

## parses: tree

```
undefined
```

## parses: errors

```
error[3,9]:illegal-return
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'return' outside of function (1:3)
```
