## tokenizes: tokens

```
comment[0,7|2,7|0,2]// comment[8,19|10,17|8,10]/* name[20,21] ;[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[20,22]
    expression: Identifier[20,21] name="x"
```

## prints {"mode":"beautify"}: code

```
x;
```

## prints {"mode":"copy"}: code

```
// line
/* block */ x;
```
