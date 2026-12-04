## tokenizes: tokens

```
comment[0,55|2,55|0,2]// name[57,66] name[67,74] {[75,76] ([79,80] name[80,81] :[81,82] name[83,89] )[89,90] :[90,91] typeof[92,98] name[99,100] </>/<=/>=[104,105] name[105,106] </>/<=/>=[106,107] ([107,108] )[108,109] :[109,110] void[111,115] }[116,117] ;[117,118] end=118
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[57,66]:unexpected-reserved-word error[67,74]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'interface' is reserved (3:0)
```
