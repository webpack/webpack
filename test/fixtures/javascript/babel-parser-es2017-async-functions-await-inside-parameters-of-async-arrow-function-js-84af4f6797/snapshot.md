## tokenizes: tokens

```
name[0,5] ([6,7] name[7,8] =[9,10] name[11,16] num[17,18] )[18,19] =>[20,22] {[23,24] }[24,25] ;[25,26] end=26
```

## parses: tree

```
undefined
```

## parses: errors

```
error[11,16]:await-expression-formal-parameter
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Await expression cannot be a default value (1:11)
```
