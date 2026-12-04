## tokenizes: tokens

```
class[0,5] name[6,7] </>/<=/>=[7,8] comment[8,15|10,13|8,10]/* name[15,16] comment[16,23|18,21|16,18]/* extends[23,30] comment[30,37|32,35|30,32]/* name[37,40] comment[40,47|42,45|40,42]/* </>/<=/>=[47,48] {[49,50] }[50,51] end=52
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,8]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:7)
```
