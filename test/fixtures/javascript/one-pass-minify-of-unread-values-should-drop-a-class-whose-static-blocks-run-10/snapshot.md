## tokenizes: tokens

```
([0,1] class[1,6] {[6,7] name[7,13] {[13,14] class[14,19] name[20,21] extends[22,29] name[30,31] ([31,32] )[32,33] {[33,34] }[34,35] }[35,36] }[36,37] )[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: ExpressionStatement[0,38]
    expression: ClassExpression[1,37]
      body: ClassBody[6,37]
        body: StaticBlock[7,36]
          body: ClassDeclaration[14,35]
            id: Identifier[20,21] name="D"
            superClass: CallExpression[30,33]
              callee: Identifier[30,31] name="f"
            body: ClassBody[33,35]
```

## prints {"mode":"beautify"}: code

```
(
  class {
    static {
      class D extends(f()){}
    }
  }
);
```

## prints {"mode":"minify"}: code

```
(class{static{class D extends(f()){}}});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(class{static{class D extends(f()){}}});
```

## prints {"mode":"copy"}: code

```
(class{static{class D extends f(){}}})
```
