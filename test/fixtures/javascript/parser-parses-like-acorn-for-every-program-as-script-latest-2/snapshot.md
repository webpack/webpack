## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] name[7,8] ;[8,9] else[10,14] if[15,17] ([18,19] name[19,20] )[20,21] name[22,23] ;[23,24] else[25,29] {[30,31] name[32,33] ;[33,34] }[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: IfStatement[0,36]
    test: Identifier[4,5] name="a"
    consequent: ExpressionStatement[7,9]
      expression: Identifier[7,8] name="b"
    alternate: IfStatement[15,36]
      test: Identifier[19,20] name="c"
      consequent: ExpressionStatement[22,24]
        expression: Identifier[22,23] name="d"
      alternate: BlockStatement[30,36]
        body: ExpressionStatement[32,34]
          expression: Identifier[32,33] name="e"
```

## prints {"mode":"beautify"}: code

```
if (a) b; else if (c) d; else {
  e;
}
```

## prints {"mode":"minify"}: code

```
if(a)b;else if(c)d;else{e}
```

## prints {"mode":"copy"}: code

```
if (a) b; else if (c) d; else { e; }
```
