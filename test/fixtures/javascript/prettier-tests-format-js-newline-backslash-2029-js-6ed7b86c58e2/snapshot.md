## tokenizes: tokens

```
num[0,1] ;[1,2] comment[2,7|4,5|2,4]/* comment[7,10|9,10|7,9]// comment[11,16|13,14|11,13]/* num[16,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body[0]: ExpressionStatement[0,2]
    expression: Literal[0,1] value=1 raw="1"
  body[1]: ExpressionStatement[16,17]
    expression: Literal[16,17] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
1;
2;
```

## prints {"mode":"minify"}: code

```
1;2;
```

## prints {"mode":"copy"}: code

```
1;/*a*///b /*c*/2

```
