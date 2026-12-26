## tokenizes: tokens

```
for[0,3] ([4,5] ;[5,6] name[7,12] ;[12,13] )[14,15] {[16,17] if[18,20] ([21,22] !/~[22,23] name[23,29] ([29,30] name[30,35] )[35,36] )[36,37] break[38,43] ;[43,44] name[45,49] ([49,50] )[50,51] ;[51,52] }[53,54] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body: ForStatement[0,54]
    test: Identifier[7,12] name="first"
    body: BlockStatement[16,54]
      body[0]: IfStatement[18,44]
        test: UnaryExpression[22,36] prefix operator="!"
          argument: CallExpression[23,36]
            callee: Identifier[23,29] name="second"
            arguments: Identifier[30,35] name="third"
        consequent: BreakStatement[38,44]
      body[1]: ExpressionStatement[45,52]
        expression: CallExpression[45,51]
          callee: Identifier[45,49] name="body"
```

## prints {"mode":"beautify"}: code

```
for (;first;) {
  if (!second(third)) break;
  body();
}
```

## prints {"mode":"minify"}: code

```
for(;first;){if(!second(third))break;body()}
```

## prints {"mode":"copy"}: code

```
for (; first; ) { if (!second(third)) break; body(); }

```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
for(;first&&second(third);)body();
```
