## tokenizes: tokens

```
comment[0,10|2,10|0,2]// comment[11,23|13,21|11,13]/* end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
```

## prints {"mode":"copy"}: code

```
//comment1
/*comment2*/
```
