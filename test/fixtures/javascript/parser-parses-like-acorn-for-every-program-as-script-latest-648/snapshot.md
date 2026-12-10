## tokenizes: tokens

```
if[0,2] ([3,4] regexp[4,7|5,6]=/a/ )[7,8] regexp[9,12|10,11]=/b/ ;[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: IfStatement[0,13]
    test: Literal[4,7] raw="/a/"
    consequent: ExpressionStatement[9,13]
      expression: Literal[9,12] raw="/b/"
```

## prints {"mode":"beautify"}: code

```
if (/a/) /b/;
```

## prints {"mode":"minify"}: code

```
if(/a/)/b/;
```
