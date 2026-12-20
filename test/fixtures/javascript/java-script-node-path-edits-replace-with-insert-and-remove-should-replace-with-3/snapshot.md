## tokenizes: tokens

```
if[0,2] ([2,3] name[3,4] )[4,5] ;[5,6] end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: IfStatement[0,6]
    test: Identifier[3,4] name="a"
    consequent: EmptyStatement[5,6]
```

## prints {"mode":"beautify"}: code

```
if (a) ;
```

## prints {"mode":"minify"}: code

```
if(a);
```

## prints {"mode":"copy"}: code

```
if(a);
```
