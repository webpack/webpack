## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[3,5] {[5,6] class[6,11] name[12,13] {[13,14] }[14,15] name[15,16] ([16,17] name[17,18] ,[18,19] name[19,20] )[20,21] }[21,22] )[22,23] ([23,24] )[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExpressionStatement[0,25]
    expression: CallExpression[0,25]
      callee: ArrowFunctionExpression[1,22]
        body: BlockStatement[5,22]
          body[0]: ClassDeclaration[6,15]
            id: Identifier[12,13] name="A"
            body: ClassBody[13,15]
          body[1]: ExpressionStatement[15,21]
            expression: CallExpression[15,21]
              callee: Identifier[15,16] name="g"
              arguments[0]: Identifier[17,18] name="A"
              arguments[1]: Identifier[19,20] name="A"
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    class A {}
    g(A, A);
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{class A{}g(A,A)})();
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
{class A{}g(A,A)}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":false}: code

```
{class A{}g(A,A)}
```

## prints {"mode":"copy"}: code

```
(()=>{class A{}g(A,A)})()
```
