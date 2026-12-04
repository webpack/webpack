## tokenizes: tokens

```
comment[0,75|2,75|0,2]// comment[76,138|78,138|76,78]// name[139,140] ?[141,142] ([143,144] name[144,145] :[145,146] name[147,148] )[148,149] =>[150,152] ([153,154] name[154,155] )[155,156] :[157,158] name[159,160] =>[161,163] name[164,165] ;[165,166] end=167
```

## parses: tree

```
undefined
```

## parses: errors

```
error[145,146]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (3:6)
```
