## tokenizes: tokens

```
name[0,6] name[7,10] {[11,12] comment[12,25|14,23|12,14]/* }[25,26] name[27,33] name[34,37] {[38,39] comment[40,53|42,51|40,42]/* }[53,54] name[55,61] name[62,65] {[66,67] comment[67,80|69,78|67,69]/* }[81,82] name[83,89] name[90,93] {[94,95] comment[96,109|98,107|96,98]/* }[110,111] name[112,118] name[119,122] {[123,124] comment[124,134|126,134|124,126]// }[135,136] name[137,143] name[144,147] {[148,149] comment[150,160|152,160|150,152]// }[161,162] end=163
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,10]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:7)
```
