## tokenizes: tokens

```
if[0,2] ([2,3] num[3,4] )[4,5] regexp[5,12|6,11]=/  foo/ end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: IfStatement[0,12]
    test: Literal[3,4] value=1 raw="1"
    consequent: ExpressionStatement[5,12]
      expression: Literal[5,12] raw="/  foo/"
```

## prints {"mode":"beautify"}: code

```
if (1) /  foo/;
```

## prints {"mode":"minify"}: code

```
if(1)/  foo/;
```

## prints {"mode":"copy"}: code

```
if(1)/  foo/
```
