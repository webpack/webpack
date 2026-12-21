## tokenizes: tokens

```
([0,1] class[1,6] name[7,8] {[8,9] [[9,10] name[10,11] ([11,12] ([12,13] )[13,14] =>[14,16] name[16,20] ([20,21] string[21,24|22,23]="C" )[24,25] )[25,26] ][26,27] ([27,28] )[28,29] {[29,30] }[30,31] }[31,32] )[32,33] ;[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: ExpressionStatement[0,34]
    expression: ClassExpression[1,32]
      id: Identifier[7,8] name="C"
      body: ClassBody[8,32]
        body: MethodDefinition[9,31] computed kind="method"
          key: CallExpression[10,26]
            callee: Identifier[10,11] name="r"
            arguments: ArrowFunctionExpression[12,25] expression
              body: CallExpression[16,25]
                callee: Identifier[16,20] name="eval"
                arguments: Literal[21,24] value="C" raw="\"C\""
          value: FunctionExpression[27,31]
            body: BlockStatement[29,31]
```

## prints {"mode":"beautify"}: code

```
(
  class C {
    [r(() => eval("C"))]() {}
  }
);
```

## prints {"mode":"minify"}: code

```
(class C{[r(()=>eval("C"))](){}});
```

## prints {"mode":"copy"}: code

```
(class C{[r(()=>eval("C"))](){}});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(class C{[r(()=>eval("C"))](){}});
```
