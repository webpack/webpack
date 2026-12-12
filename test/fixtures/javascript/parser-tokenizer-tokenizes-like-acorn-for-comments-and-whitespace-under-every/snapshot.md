## tokenizes: tokens

```
comment[0,7|2,7|0,2]// comment[8,19|10,17|8,10]/* comment[20,39|22,37|20,22]/* name[40,41] comment[42,48|44,48|42,44]// end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: ExpressionStatement[40,41]
    expression: Identifier[40,41] name="a"
```

## prints {"mode":"beautify"}: code

```
a;
```

## prints {"mode":"copy"}: code

```
"// line\n/* block */ /*\n multi\r\n line */ a // end"
```
