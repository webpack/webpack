## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] comment[10,16|12,14|10,12]/* name[17,23] comment[24,30|26,28|24,26]/* {[31,32] comment[33,39|35,37|33,35]/* comment[42,48|44,46|42,44]/* export[51,57] const[58,63] name[64,67] =[68,69] string[70,75|71,74]="foo" ;[75,76] export[79,85] {[86,87] name[88,91] }[92,93] ;[93,94] comment[95,101|97,99|95,97]/* comment[104,110|106,108|104,106]/* }[111,112] comment[112,118|114,116|112,114]/* ;[118,119] comment[119,125|121,123|119,121]/* const[127,132] name[133,135] =[136,137] name[138,144] comment[144,152|146,150|144,146]/* {[152,153] comment[156,164|158,162|156,158]/* }[165,166] ;[166,167] end=168
```

## parses: tree

```
undefined
```

## parses: errors

```
error[31,32]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:31)
```
