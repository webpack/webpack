## tokenizes: tokens

```
if[0,2] ([2,3] name[3,4] )[4,5] name[5,6] ;[6,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: IfStatement[0,7]
    test: Identifier[3,4] name="a"
    consequent: ExpressionStatement[5,7]
      expression: Identifier[5,6] name="b"
```

## prints {"mode":"beautify"}: code

```
if (a) b;
```

## prints {"mode":"minify"}: code

```
if(a)b;
```

## prints {"mode":"copy"}: code

```
if(a)b;
```
