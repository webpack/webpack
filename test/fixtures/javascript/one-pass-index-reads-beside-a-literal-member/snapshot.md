## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[16,19] name[20,21] =[22,23] [[24,25] num[25,26] ,[26,27] num[28,29] ,[29,30] num[31,32] ][32,33] ;[33,34] name[36,43] .[43,44] name[44,47] ([47,48] name[48,49] [[49,50] num[50,51] ][51,52] ,[52,53] name[54,55] [[55,56] num[56,57] ][57,58] ,[58,59] ([60,61] num[61,66]=null )[66,67] .[67,68] name[68,69] )[69,70] ;[70,71] }[72,73] )[73,74] ([74,75] )[75,76] ;[76,77] end=78
```

## parses: tree

```
Program[0,78] sourceType="module"
  body: ExpressionStatement[0,77]
    expression: CallExpression[0,76]
      callee: FunctionExpression[1,73]
        body: BlockStatement[13,73]
          body[0]: VariableDeclaration[16,34] kind="var"
            declarations: VariableDeclarator[20,33]
              id: Identifier[20,21] name="a"
              init: ArrayExpression[24,33]
                elements[0]: Literal[25,26] value=1 raw="1"
                elements[1]: Literal[28,29] value=2 raw="2"
                elements[2]: Literal[31,32] value=3 raw="3"
          body[1]: ExpressionStatement[36,71]
            expression: CallExpression[36,70]
              callee: MemberExpression[36,47]
                object: Identifier[36,43] name="console"
                property: Identifier[44,47] name="log"
              arguments[0]: MemberExpression[48,52] computed
                object: Identifier[48,49] name="a"
                property: Literal[50,51] value=0 raw="0"
              arguments[1]: MemberExpression[54,58] computed
                object: Identifier[54,55] name="a"
                property: Literal[56,57] value=1 raw="1"
              arguments[2]: MemberExpression[60,69]
                object: Literal[61,66] value=null raw="1e400"
                property: Identifier[68,69] name="x"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var a = [1, 2, 3];
    console.log(a[0], a[1], (1 / 0).x);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var a=[1,2,3];console.log(a[0],a[1],(1/0).x)})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(1,2,(1/0).x);
```

## prints {"mode":"copy"}: code

```
(function () {
	var a = [1, 2, 3];
	console.log(a[0], a[1], (1e400).x);
})();

```
