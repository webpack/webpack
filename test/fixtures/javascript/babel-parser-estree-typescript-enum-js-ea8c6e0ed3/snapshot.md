## tokenizes: tokens

```
name[0,4] name[5,6] {[7,8] name[11,12] ,[12,13] string[16,19|17,18]="r" }[20,21] end=22
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[0,4]:unexpected-reserved-word error[5,6]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'enum' is reserved (1:0)
```
