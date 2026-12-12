## tokenizes: tokens

```
num[0,1] ;[1,2] comment[3,7|5,5|3,5]/* comment[8,15|10,13|8,10]/* end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,2]
    expression: Literal[0,1] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
1;
```

## prints {"mode":"copy"}: code

```
1;
/**/ /*
x */

```
