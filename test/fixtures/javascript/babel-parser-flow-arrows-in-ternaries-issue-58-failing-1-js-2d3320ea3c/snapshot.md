## tokenizes: tokens

```
comment[0,42|2,42|0,2]// name[43,44] ?[45,46] ([47,48] name[48,49] )[49,50] :[51,52] ([53,54] name[54,55] =>[56,58] name[59,60] )[60,61] =>[62,64] name[65,66] ;[66,67] end=67
```

## parses: tree

```
undefined
```

## parses: errors

```
error[54,55]:invalid-lhs
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to rvalue (2:11)
```
