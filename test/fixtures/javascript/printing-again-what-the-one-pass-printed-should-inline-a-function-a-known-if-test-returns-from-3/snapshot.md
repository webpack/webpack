## tokenizes: tokens

```
name[0,1] ([1,2] ([4,5] ([5,6] )[6,7] =>[8,10] {[11,12] if[15,17] ([18,19] ([19,20] name[20,21] ([21,22] )[22,23] ,[23,24] name[25,26] ([26,27] )[27,28] ,[28,29] num[30,31] )[31,32] )[32,33] {[34,35] return[39,45] name[46,47] ([47,48] )[48,49] ;[49,50] }[53,54] else[55,59] {[60,61] return[65,71] name[72,73] ([73,74] )[74,75] ;[75,76] }[79,80] }[82,83] )[83,84] ([84,85] )[85,86] )[87,88] ;[88,89] end=90
```

## parses: tree

```
Program[0,90] sourceType="module"
  body: ExpressionStatement[0,89]
    expression: CallExpression[0,88]
      callee: Identifier[0,1] name="k"
      arguments: CallExpression[4,86]
        callee: ArrowFunctionExpression[5,83]
          body: BlockStatement[11,83]
            body: IfStatement[15,80]
              test: SequenceExpression[20,31]
                expressions[0]: CallExpression[20,23]
                  callee: Identifier[20,21] name="g"
                expressions[1]: CallExpression[25,28]
                  callee: Identifier[25,26] name="f"
                expressions[2]: Literal[30,31] value=0 raw="0"
              consequent: BlockStatement[34,54]
                body: ReturnStatement[39,50]
                  argument: CallExpression[46,49]
                    callee: Identifier[46,47] name="x"
              alternate: BlockStatement[60,80]
                body: ReturnStatement[65,76]
                  argument: CallExpression[72,75]
                    callee: Identifier[72,73] name="y"
```

## prints {"mode":"beautify"}: code

```
k(
  (
    () => {
      if (g(), f(), 0) {
        return x();
      } else {
        return y();
      }
    }
  )()
);
```

## prints {"mode":"minify"}: code

```
k((()=>{if(g(),f(),0){return x()}else{return y()}})());
```

## prints {"mode":"copy"}: code

```
k(
	(() => {
		if ((g(), f(), 0)) {
			return x();
		} else {
			return y();
		}
	})()
);

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module","toplevel":true}: code

```
k((g(),f(),y()));
```
