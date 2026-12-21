## tokenizes: tokens

```
name[0,1] ([1,2] ([4,5] ([5,6] )[6,7] =>[8,10] {[11,12] name[15,16] ([16,17] )[17,18] ,[18,19] name[20,21] ([21,22] )[22,23] ;[23,24] return[27,33] num[34,35] ;[35,36] }[38,39] )[39,40] ([40,41] )[41,42] )[43,44] ;[44,45] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: ExpressionStatement[0,45]
    expression: CallExpression[0,44]
      callee: Identifier[0,1] name="k"
      arguments: CallExpression[4,42]
        callee: ArrowFunctionExpression[5,39]
          body: BlockStatement[11,39]
            body[0]: ExpressionStatement[15,24]
              expression: SequenceExpression[15,23]
                expressions[0]: CallExpression[15,18]
                  callee: Identifier[15,16] name="g"
                expressions[1]: CallExpression[20,23]
                  callee: Identifier[20,21] name="f"
            body[1]: ReturnStatement[27,36]
              argument: Literal[34,35] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
k(
  (
    () => {
      g(), f();
      return 1;
    }
  )()
);
```

## prints {"mode":"minify"}: code

```
k((()=>{g(),f();return 1})());
```

## prints {"mode":"copy"}: code

```
k(
	(() => {
		g(), f();
		return 1;
	})()
);

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module","toplevel":true}: code

```
k((g(),f(),1));
```
