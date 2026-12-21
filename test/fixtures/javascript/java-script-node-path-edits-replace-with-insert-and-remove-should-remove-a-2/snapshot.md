## tokenizes: tokens

```
if[0,2] ([2,3] name[3,4] )[4,5] name[5,6] ;[6,7] else[7,11] name[12,13] ;[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: IfStatement[0,14]
    test: Identifier[3,4] name="a"
    consequent: ExpressionStatement[5,7]
      expression: Identifier[5,6] name="b"
    alternate: ExpressionStatement[12,14]
      expression: Identifier[12,13] name="c"
```

## prints {"mode":"beautify"}: code

```
if (a) b; else c;
```

## prints {"mode":"minify"}: code

```
if(a)b;else c;
```

## prints {"mode":"copy"}: code

```
if(a)b;else c;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["IfStatement"],"exit":false,"at":[{"type":"IfStatement","do":"remove","args":[{"node":"alternate"}]}]}}: code

```
if(a)b;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["IfStatement"],"exit":false,"at":[{"type":"IfStatement","do":"remove","args":[{"node":"alternate"}]}]}}: visits

```
IfStatement[0,14] !remove
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["IfStatement"],"exit":false,"at":[{"type":"IfStatement","do":"insert","args":["after",{"node":"alternate"}]}]}}: code

```
if(a)b;c;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["IfStatement"],"exit":false,"at":[{"type":"IfStatement","do":"insert","args":["after",{"node":"alternate"}]}]}}: visits

```
IfStatement[0,14] !insert
```
