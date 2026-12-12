## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[3,5] {[5,6] name[6,7] ([7,8] this[8,12] ,[12,13] ([13,14] )[14,15] =>[15,17] {[17,18] return[18,24] num[25,26] }[26,27] )[27,28] }[28,29] )[29,30] ([30,31] )[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ExpressionStatement[0,32]
    expression: CallExpression[0,32]
      callee: ArrowFunctionExpression[1,29]
        body: BlockStatement[5,29]
          body: ExpressionStatement[6,28]
            expression: CallExpression[6,28]
              callee: Identifier[6,7] name="g"
              arguments[0]: ThisExpression[8,12]
              arguments[1]: ArrowFunctionExpression[13,27]
                body: BlockStatement[17,27]
                  body: ReturnStatement[18,26]
                    argument: Literal[25,26] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    g(this, () => 1);
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{g(this,()=>1)})();
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":false}: code

```
g(this,()=>1);
```

## prints {"mode":"copy"}: code

```
(()=>{g(this,()=>{return 1})})()
```
