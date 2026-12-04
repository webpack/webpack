## tokenizes: tokens

```
import[0,6] {[7,8] comment[9,16|11,14|9,11]/* name[17,18] ,[18,19] comment[20,27|22,25|20,22]/* name[28,29] comment[30,37|32,35|30,32]/* }[38,39] comment[40,47|42,45|40,42]/* name[48,50] name[51,53] name[54,58] string[59,62|60,61]="x" ;[62,63] export[64,70] {[71,72] comment[73,80|75,78|73,75]/* name[81,82] }[83,84] name[85,87] name[88,91] name[92,96] string[97,100|98,99]="x" ;[100,101] end=102
```

## parses: tree

```
undefined
```

## parses: errors

```
error[48,50]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:48)
```
