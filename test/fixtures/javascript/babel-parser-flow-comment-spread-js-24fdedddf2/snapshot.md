## tokenizes: tokens

```
comment[0,8|2,6|0,2]/* function[9,17] name[18,46] ([46,47] )[47,48] {[49,50] var[53,56] name[57,58] =[59,60] ([61,62] ...[62,65] name[65,69] :[69,70] name[71,74] )[74,75] =>[76,78] {[79,80] }[80,81] ;[81,82] }[83,84] end=85
```

## parses: tree

```
undefined
```

## parses: errors

```
error[69,70]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (3:18)
```
