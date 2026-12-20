## tokenizes: tokens

```
comment[0,67|2,67|0,2]// comment[68,118|70,118|68,70]// import[120,126] {[127,128] }[128,129] name[130,134] ([135,136] ([136,137] string[137,140|138,139]="a" )[140,141] )[141,142] ;[142,143] end=144
```

## parses: tree

```
undefined
```

## parses: errors

```
error[135,136]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (4:15)
```
