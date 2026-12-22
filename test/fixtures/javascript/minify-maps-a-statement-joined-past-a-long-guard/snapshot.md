## tokenizes: tokens

```
name[0,1] ([1,2] )[2,3] ;[3,4] ([5,6] num[6,7] ,[7,8] num[9,11] ,[11,12] function[13,21] ([22,23] )[23,24] {[25,26] name[28,32] ([32,33] )[33,34] ;[34,35] }[36,37] ([37,38] )[38,39] )[39,40] ;[40,41] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body[0]: ExpressionStatement[0,4]
    expression: CallExpression[0,3]
      callee: Identifier[0,1] name="a"
  body[1]: ExpressionStatement[5,41]
    expression: SequenceExpression[6,39]
      expressions[0]: Literal[6,7] value=1 raw="1"
      expressions[1]: Literal[9,11] value=22 raw="22"
      expressions[2]: CallExpression[13,39]
        callee: FunctionExpression[13,37]
          body: BlockStatement[25,37]
            body: ExpressionStatement[28,35]
              expression: CallExpression[28,34]
                callee: Identifier[28,32] name="work"
```

## prints {"mode":"beautify"}: code

```
a();
1,
22,
function () {
  work();
}();
```

## prints {"mode":"minify"}: code

```
a();1,22,function(){work()}();
```

## prints {"mode":"copy"}: code

```
a();
(1, 22, function () {
	work();
}());

```

## prints {"mode":"minify","mangle":false}: code

```
a(),work();
```
