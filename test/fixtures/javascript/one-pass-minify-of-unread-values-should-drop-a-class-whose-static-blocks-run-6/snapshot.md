## tokenizes: tokens

```
([0,1] class[1,6] {[6,7] [[7,8] name[8,9] ][9,10] ([10,11] )[11,12] {[12,13] }[13,14] }[14,15] )[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: ClassExpression[1,15]
      body: ClassBody[6,15]
        body: MethodDefinition[7,14] computed kind="method"
          key: Identifier[8,9] name="a"
          value: FunctionExpression[10,14]
            body: BlockStatement[12,14]
```

## prints {"mode":"beautify"}: code

```
(
  class {
    [a]() {}
  }
);
```

## prints {"mode":"minify"}: code

```
(class{[a](){}});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(class{[a](){}});
```

## prints {"mode":"copy"}: code

```
(class{[a](){}})
```
