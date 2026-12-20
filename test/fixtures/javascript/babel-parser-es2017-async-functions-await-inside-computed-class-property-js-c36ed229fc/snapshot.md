## tokenizes: tokens

```
name[0,5] ([6,7] )[7,8] =>[9,11] class[12,17] {[18,19] [[22,23] name[23,28] num[29,31] ][31,32] ([32,33] )[33,34] {[35,36] }[37,38] }[39,40] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: ExpressionStatement[0,40]
    expression: ArrowFunctionExpression[0,40] expression async
      body: ClassExpression[12,40]
        body: ClassBody[18,40]
          body: MethodDefinition[22,38] computed kind="method"
            key: AwaitExpression[23,31]
              argument: Literal[29,31] value=42 raw="42"
            value: FunctionExpression[32,38]
              body: BlockStatement[35,38]
```

## prints {"mode":"beautify"}: code

```
async () => class {
  [await 42]() {}
};
```

## prints {"mode":"minify"}: code

```
async()=>class{[await 42](){}};
```

## prints {"mode":"copy"}: code

```
async () => class {
  [await 42]() { }
}

```
