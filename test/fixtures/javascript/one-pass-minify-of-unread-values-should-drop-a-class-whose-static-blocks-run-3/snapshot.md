## tokenizes: tokens

```
([0,1] class[1,6] {[6,7] [[7,8] string[8,19|9,18]="prototype" ][19,20] ([20,21] )[21,22] {[22,23] }[23,24] }[24,25] )[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExpressionStatement[0,26]
    expression: ClassExpression[1,25]
      body: ClassBody[6,25]
        body: MethodDefinition[7,24] computed kind="method"
          key: Literal[8,19] value="prototype" raw="\"prototype\""
          value: FunctionExpression[20,24]
            body: BlockStatement[22,24]
```

## prints {"mode":"beautify"}: code

```
(
  class {
    ["prototype"]() {}
  }
);
```

## prints {"mode":"minify"}: code

```
(class{["prototype"](){}});
```

## prints {"mode":"copy"}: code

```
(class{["prototype"](){}})
```
