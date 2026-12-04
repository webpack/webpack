## tokenizes: tokens

```
comment[0,46|2,46|0,2]// name[47,48] ?[49,50] ([51,52] name[52,53] =>[54,56] name[57,58] )[58,59] =>[60,62] ([63,64] name[64,65] )[65,66] :[67,68] name[69,70] =>[71,73] name[74,75] ;[75,76] end=76
```

## parses: tree

```
undefined
```

## parses: errors

```
error[52,53]:invalid-lhs
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to rvalue (2:5)
```
