## tokenizes: tokens

```
([0,1] class[1,6] {[6,7] name[7,13] [[13,14] string[14,25|15,24]="prototype" ][25,26] ([26,27] )[27,28] {[28,29] }[29,30] }[30,31] )[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ExpressionStatement[0,32]
    expression: ClassExpression[1,31]
      body: ClassBody[6,31]
        body: MethodDefinition[7,30] computed static kind="method"
          key: Literal[14,25] value="prototype" raw="\"prototype\""
          value: FunctionExpression[26,30]
            body: BlockStatement[28,30]
```

## prints {"mode":"beautify"}: code

```
(
  class {
    static ["prototype"]() {}
  }
);
```

## prints {"mode":"minify"}: code

```
(class{static["prototype"](){}});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(class{static["prototype"](){}});
```

## prints {"mode":"copy"}: code

```
(class{static["prototype"](){}})
```
