## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] if[7,9] ([10,11] name[11,12] )[12,13] name[14,15] ;[15,16] else[17,21] name[22,23] ;[23,24] else[25,29] name[30,31] ;[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: IfStatement[0,32]
    test: Identifier[4,5] name="a"
    consequent: IfStatement[7,24]
      test: Identifier[11,12] name="b"
      consequent: ExpressionStatement[14,16]
        expression: Identifier[14,15] name="c"
      alternate: ExpressionStatement[22,24]
        expression: Identifier[22,23] name="d"
    alternate: ExpressionStatement[30,32]
      expression: Identifier[30,31] name="e"
```

## prints {"mode":"beautify"}: code

```
if (a) if (b) c; else d; else e;
```

## prints {"mode":"minify"}: code

```
if(a)if(b)c;else d;else e;
```

## prints {"mode":"copy"}: code

```
if (a) if (b) c; else d; else e;

```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["IfStatement"],"exit":false,"at":[{"type":"IfStatement","source":"if (b) c; else d;","do":"remove","args":[{"node":"alternate"}]}]}}: code

```
if(a){if(b)c}else e;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["IfStatement"],"exit":false,"at":[{"type":"IfStatement","source":"if (b) c; else d;","do":"remove","args":[{"node":"alternate"}]}]}}: visits

```
IfStatement[0,32]
IfStatement[7,24] !remove
```
