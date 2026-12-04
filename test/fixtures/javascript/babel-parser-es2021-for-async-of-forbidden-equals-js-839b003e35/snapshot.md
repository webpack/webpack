## tokenizes: tokens

```
comment[0,76|2,76|0,2]// comment[77,110|79,110|77,79]// for[111,114] ([115,116] name[116,121] name[122,124] =[125,126] name[127,128] )[128,129] ;[129,130] end=131
```

## parses: tree

```
undefined
```

## parses: errors

```
error[125,126]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (3:14)
```
