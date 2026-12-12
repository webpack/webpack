## tokenizes: tokens

```
length 55832, sha256 0da92f5482bad27c
name[0,1] ;[1,2] name[2,3] ;[3,4] name[4,5] ;[5,6] name[6,7] ;[7,8] name[8,9] ;[9,10] name[10,11] ;[11,12] name[12,13] ;[13,14] name[14,15] ;[15,16] name[16,17] ;[17,18] name[18,19] ;[19,20] name[20,2
…
3990] name[3990,3991] ;[3991,3992] name[3992,3993] ;[3993,3994] name[3994,3995] ;[3995,3996] name[3996,3997] ;[3997,3998] name[3998,3999] ;[3999,4000] comment[4000,4009|4002,4007|4000,4002]/* end=4009
```

## parses: tree

```
length 180708, sha256 e9408f2e8317378a
Program[0,4009] sourceType="module"
  body[0]: ExpressionStatement[0,2]
    expression: Identifier[0,1] name="a"
  body[1]: ExpressionStatement[2,4]
    expression: Identifier[2,3] name="a"
  body[2]:
…
4,3995] name="a"
  body[1998]: ExpressionStatement[3996,3998]
    expression: Identifier[3996,3997] name="a"
  body[1999]: ExpressionStatement[3998,4000]
    expression: Identifier[3998,3999] name="a"
```

## prints {"mode":"beautify"}: code

```
length 5999, sha256 f1fe21975b1810f3
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
…
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
```

## prints {"mode":"minify"}: code

```
length 4000, sha256 8c58bd96200034bb
a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;
…
a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;
```

## prints {"mode":"copy"}: code

```
length 4009, sha256 6ec9db73d5339dfa
a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;
…
;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;/* end */
```
