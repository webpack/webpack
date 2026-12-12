## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] if[15,17] ([18,19] name[19,20] ([20,21] )[21,22] )[22,23] {[24,25] name[26,27] ([27,28] )[28,29] ;[29,30] return[31,37] ;[37,38] }[39,40] name[41,42] ([42,43] )[43,44] ;[44,45] }[46,47] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: FunctionDeclaration[0,47]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,47]
      body[0]: IfStatement[15,40]
        test: CallExpression[19,22]
          callee: Identifier[19,20] name="a"
        consequent: BlockStatement[24,40]
          body[0]: ExpressionStatement[26,30]
            expression: CallExpression[26,29]
              callee: Identifier[26,27] name="b"
          body[1]: ReturnStatement[31,38]
      body[1]: ExpressionStatement[41,45]
        expression: CallExpression[41,44]
          callee: Identifier[41,42] name="c"
```

## prints {"mode":"beautify"}: code

```
function f() {
  if (a()) {
    b();
    return;
  }
  c();
}
```

## prints {"mode":"minify"}: code

```
function f(){if(a()){b();return}c()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){a()?b():c()}
```

## prints {"mode":"copy"}: code

```
function f() { if (a()) { b(); return; } c(); }

```
