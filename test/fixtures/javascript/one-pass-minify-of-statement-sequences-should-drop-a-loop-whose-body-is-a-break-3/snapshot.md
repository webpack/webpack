## tokenizes: tokens

```
class[0,5] name[6,7] {[7,8] name[8,14] {[14,15] for[15,18] ([18,19] ;[19,20] ;[20,21] )[21,22] break[22,27] ;[27,28] name[28,29] ([29,30] )[30,31] }[31,32] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ClassDeclaration[0,33]
    id: Identifier[6,7] name="C"
    body: ClassBody[7,33]
      body: StaticBlock[8,32]
        body[0]: ForStatement[15,28]
          body: BreakStatement[22,28]
        body[1]: ExpressionStatement[28,31]
          expression: CallExpression[28,31]
            callee: Identifier[28,29] name="g"
```

## prints {"mode":"beautify"}: code

```
class C {
  static {
    for (;;) break;
    g();
  }
}
```

## prints {"mode":"minify"}: code

```
class C{static{for(;;)break;g()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
class C{static{g()}}
```

## prints {"mode":"copy"}: code

```
class C{static{for(;;)break;g()}}
```
