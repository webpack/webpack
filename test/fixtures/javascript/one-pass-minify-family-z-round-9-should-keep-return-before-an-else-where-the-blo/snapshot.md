## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] if[13,15] ([15,16] name[16,17] )[17,18] return[18,24] ;[24,25] else[25,29] for[30,33] ([33,34] ;[34,35] ;[35,36] )[36,37] name[37,38] ([38,39] )[39,40] ;[40,41] name[41,42] ([42,43] )[43,44] }[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: FunctionDeclaration[0,45]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,45]
      body[0]: IfStatement[13,41]
        test: Identifier[16,17] name="x"
        consequent: ReturnStatement[18,25]
        alternate: ForStatement[30,41]
          body: ExpressionStatement[37,41]
            expression: CallExpression[37,40]
              callee: Identifier[37,38] name="g"
      body[1]: ExpressionStatement[41,44]
        expression: CallExpression[41,44]
          callee: Identifier[41,42] name="w"
```

## prints {"mode":"beautify"}: code

```
function f() {
  if (x) return; else for (;;) g();
  w();
}
```

## prints {"mode":"minify"}: code

```
function f(){if(x)return;else for(;;)g();w()}
```

## prints {"mode":"copy"}: code

```
function f(){if(x)return;else for(;;)g();w()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){if(!x){for(;;)g();w()}}
```
