## tokenizes: tokens

```
comment[0,24|2,24|0,2]// name[25,26] ?[27,28] name[29,34] ([35,36] name[36,37] =>[38,40] name[41,42] )[42,43] =>[44,46] ([47,48] name[48,49] )[49,50] :[51,52] name[53,54] =>[55,57] name[58,59] ;[59,60] end=60
```

## parses: tree

```
undefined
```

## parses: errors

```
error[36,37]:invalid-lhs
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to rvalue (2:11)
```
