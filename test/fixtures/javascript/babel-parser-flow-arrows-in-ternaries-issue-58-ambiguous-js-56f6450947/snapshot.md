## tokenizes: tokens

```
comment[0,34|2,34|0,2]// comment[35,66|37,66|35,37]// comment[67,98|69,98|67,69]// name[99,100] ?[101,102] ([103,104] name[104,105] )[105,106] :[107,108] name[109,110] =>[111,113] ([114,115] name[115,116] )[116,117] :[118,119] name[120,121] =>[122,124] name[125,126] ;[126,127] end=128
```

## parses: tree

```
undefined
```

## parses: errors

```
error[118,119]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (4:19)
```
