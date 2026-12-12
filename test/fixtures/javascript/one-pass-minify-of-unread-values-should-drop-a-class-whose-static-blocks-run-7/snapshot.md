## tokenizes: tokens

```
([0,1] class[1,6] {[6,7] name[7,13] {[13,14] name[14,15] ([15,16] )[16,17] }[17,18] }[18,19] )[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: ClassExpression[1,19]
      body: ClassBody[6,19]
        body: StaticBlock[7,18]
          body: ExpressionStatement[14,17]
            expression: CallExpression[14,17]
              callee: Identifier[14,15] name="f"
```

## prints {"mode":"beautify"}: code

```
(
  class {
    static {
      f();
    }
  }
);
```

## prints {"mode":"minify"}: code

```
(class{static{f()}});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
f();
```

## prints {"mode":"copy"}: code

```
(class{static{f()}})
```
