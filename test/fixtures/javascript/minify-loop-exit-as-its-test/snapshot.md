## tokenizes: tokens

```
for[0,3] ([4,5] ;[5,6] name[7,8] ;[8,9] )[10,11] {[12,13] if[14,16] ([17,18] !/~[18,19] name[19,20] ([20,21] name[21,22] )[22,23] )[23,24] break[25,30] ;[30,31] name[32,33] ([33,34] )[34,35] ;[35,36] }[37,38] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ForStatement[0,38]
    test: Identifier[7,8] name="a"
    body: BlockStatement[12,38]
      body[0]: IfStatement[14,31]
        test: UnaryExpression[18,23] prefix operator="!"
          argument: CallExpression[19,23]
            callee: Identifier[19,20] name="b"
            arguments: Identifier[21,22] name="a"
        consequent: BreakStatement[25,31]
      body[1]: ExpressionStatement[32,36]
        expression: CallExpression[32,35]
          callee: Identifier[32,33] name="c"
```

## prints {"mode":"beautify"}: code

```
for (;a;) {
  if (!b(a)) break;
  c();
}
```

## prints {"mode":"minify"}: code

```
for(;a;){if(!b(a))break;c()}
```

## prints {"mode":"copy"}: code

```
for (; a; ) { if (!b(a)) break; c(); }

```
