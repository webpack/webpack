## tokenizes: tokens

```
name[0,5] </>/<=/>=[6,7] name[7,8] </>/<=/>=[8,9] ([9,10] name[10,12] :[12,13] ([14,15] )[15,16] =>[17,19] name[20,21] )[21,22] ;[22,23] comment[25,95|27,95|25,27]// comment[96,134|98,134|96,98]// ([135,136] name[136,141] </>/<=/>=[142,143] name[143,144] +/-[145,146] name[147,148] </>/<=/>=[148,149] ([149,150] name[150,152] :[152,153] name[154,155] )[155,156] :[156,157] name[158,159] =>[160,162] name[163,165] )[165,166] ;[166,167] end=168
```

## parses: tree

```
undefined
```

## parses: errors

```
error[12,13]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:12)
```
