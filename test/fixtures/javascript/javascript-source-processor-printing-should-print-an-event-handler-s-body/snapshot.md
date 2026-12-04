## tokenizes: tokens

```
name[0,1] ([1,2] )[2,3] ;[3,4] return[5,11] new[12,15] .[15,16] name[16,22] end=22
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,11]:illegal-return
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'return' outside of function (1:5)
```

## prints {"mode":"minify","sourceType":"event-handler"}: code

```
x();return new.target
```
