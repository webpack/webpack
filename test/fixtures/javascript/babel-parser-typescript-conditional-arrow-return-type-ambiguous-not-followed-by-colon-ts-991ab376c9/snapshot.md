## tokenizes: tokens

```
comment[0,78|2,78|0,2]// comment[79,135|81,135|79,81]// name[136,137] ?[138,139] ([140,141] {[141,142] name[143,144] }[145,146] :[146,147] name[148,149] )[149,150] :[150,151] name[152,153] =>[154,156] name[157,158] ;[158,159] end=160
```

## parses: tree

```
undefined
```

## parses: errors

```
error[146,147]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (3:10)
```
