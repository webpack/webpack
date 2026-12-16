## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[16,19] name[20,21] =[22,23] [[24,25] num[25,26] ,[26,27] num[28,29] ,[29,30] num[31,32] ][32,33] ;[33,34] name[36,43] .[43,44] name[44,47] ([47,48] name[48,49] [[49,50] comment[50,61|52,59|50,52]/* num[62,63] ][63,64] ,[64,65] name[66,67] [[67,68] num[68,69] ][69,70] )[70,71] ;[71,72] }[73,74] )[74,75] ([75,76] )[76,77] ;[77,78] end=79
```

## parses: tree

```
Program[0,79] sourceType="module"
  body: ExpressionStatement[0,78]
    expression: CallExpression[0,77]
      callee: FunctionExpression[1,74]
        body: BlockStatement[13,74]
          body[0]: VariableDeclaration[16,34] kind="var"
            declarations: VariableDeclarator[20,33]
              id: Identifier[20,21] name="a"
              init: ArrayExpression[24,33]
                elements[0]: Literal[25,26] value=1 raw="1"
                elements[1]: Literal[28,29] value=2 raw="2"
                elements[2]: Literal[31,32] value=3 raw="3"
          body[1]: ExpressionStatement[36,72]
            expression: CallExpression[36,71]
              callee: MemberExpression[36,47]
                object: Identifier[36,43] name="console"
                property: Identifier[44,47] name="log"
              arguments[0]: MemberExpression[48,64] computed
                object: Identifier[48,49] name="a"
                property: Literal[62,63] value=0 raw="0"
              arguments[1]: MemberExpression[66,70] computed
                object: Identifier[66,67] name="a"
                property: Literal[68,69] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var a = [1, 2, 3];
    console.log(a[0], a[1]);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var a=[1,2,3];console.log(a[0],a[1])})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(){var a=[1,2,3];console.log(a[/*! keep */0],a[1])}();
```

## prints {"mode":"copy"}: code

```
(function () {
	var a = [1, 2, 3];
	console.log(a[/*! keep */ 0], a[1]);
})();

```
