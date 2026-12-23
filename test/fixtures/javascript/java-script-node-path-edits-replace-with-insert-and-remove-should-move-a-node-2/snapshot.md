## tokenizes: tokens

```
name[0,1] ;[1,2] if[2,4] ([4,5] name[5,6] )[6,7] name[7,8] ;[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body[0]: ExpressionStatement[0,2]
    expression: Identifier[0,1] name="a"
  body[1]: IfStatement[2,9]
    test: Identifier[5,6] name="b"
    consequent: ExpressionStatement[7,9]
      expression: Identifier[7,8] name="c"
```

## prints {"mode":"beautify"}: code

```
a;
if (b) c;
```

## prints {"mode":"minify"}: code

```
a;if(b)c;
```

## prints {"mode":"copy"}: code

```
a;if(b)c;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"fixture":"moveConsequent"}}: code

```
a;if(b);else c;
```
