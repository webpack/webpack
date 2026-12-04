## tokenizes: tokens

```
comment[0,77|2,77|0,2]// comment[78,101|80,101|78,80]// name[102,103] ?[104,105] </>/<=/>=[106,107] name[107,108] </>/<=/>=[108,109] name[109,114] ([114,115] name[115,116] )[116,117] :[118,119] name[120,121] ;[121,122] end=123
```

## parses: tree

```
undefined
```

## parses: errors

```
error[106,107]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (3:4)
```
