## tokenizes: tokens

```
for[0,3] ([4,5] ;[5,6] ;[6,7] )[7,8] {[9,10] if[11,13] ([14,15] name[15,16] ([16,17] )[17,18] )[18,19] {[20,21] name[22,23] ([23,24] )[24,25] ;[25,26] continue[27,35] ;[35,36] }[37,38] name[39,40] ([40,41] )[41,42] ;[42,43] }[44,45] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: ForStatement[0,45]
    body: BlockStatement[9,45]
      body[0]: IfStatement[11,38]
        test: CallExpression[15,18]
          callee: Identifier[15,16] name="a"
        consequent: BlockStatement[20,38]
          body[0]: ExpressionStatement[22,26]
            expression: CallExpression[22,25]
              callee: Identifier[22,23] name="b"
          body[1]: ContinueStatement[27,36]
      body[1]: ExpressionStatement[39,43]
        expression: CallExpression[39,42]
          callee: Identifier[39,40] name="c"
```

## prints {"mode":"beautify"}: code

```
for (;;) {
  if (a()) {
    b();
    continue;
  }
  c();
}
```

## prints {"mode":"minify"}: code

```
for(;;){if(a()){b();continue}c()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
for(;;)a()?b():c();
```

## prints {"mode":"copy"}: code

```
for (;;) { if (a()) { b(); continue; } c(); }

```
