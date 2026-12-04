## tokenizes: tokens

```
class[0,5] comment[5,12|7,10|5,7]/* name[12,13] comment[13,20|15,18|13,15]/* extends[20,27] comment[27,34|29,32|27,29]/* name[34,35] comment[35,42|37,40|35,37]/* </>/<=/>=[42,43] comment[43,50|45,48|43,45]/* name[50,51] comment[51,58|53,56|51,53]/* </>/<=/>=[58,59] comment[59,66|61,64|59,61]/* {[67,68] }[68,69] end=70
```

## parses: tree

```
undefined
```

## parses: errors

```
error[42,43]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:42)
```
