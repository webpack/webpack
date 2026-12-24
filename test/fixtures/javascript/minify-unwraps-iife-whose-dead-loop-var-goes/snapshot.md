## tokenizes: tokens

```
!/~[0,1] function[1,9] ([10,11] )[11,12] {[13,14] name[16,17] :[17,18] for[19,22] ([23,24] var[24,27] name[28,29] =[30,31] name[32,39] .[39,40] name[40,43] ([43,44] num[44,45] )[45,46] ,[46,47] name[48,49] =[50,51] typeof[52,58] name[59,60] ;[60,61] !/~[62,63] num[63,64] ;[64,65] )[66,67] continue[68,76] name[77,78] ;[78,79] name[81,88] .[88,89] name[89,92] ([92,93] num[93,94] )[94,95] ;[95,96] }[97,98] ([98,99] )[99,100] ;[100,101] end=102
```

## parses: tree

```
Program[0,102] sourceType="module"
  body: ExpressionStatement[0,101]
    expression: UnaryExpression[0,100] prefix operator="!"
      argument: CallExpression[1,100]
        callee: FunctionExpression[1,98]
          body: BlockStatement[13,98]
            body[0]: LabeledStatement[16,79]
              label: Identifier[16,17] name="L"
              body: ForStatement[19,79]
                init: VariableDeclaration[24,60] kind="var"
                  declarations[0]: VariableDeclarator[28,46]
                    id: Identifier[28,29] name="b"
                    init: CallExpression[32,46]
                      callee: MemberExpression[32,43]
                        object: Identifier[32,39] name="console"
                        property: Identifier[40,43] name="log"
                      arguments: Literal[44,45] value=1 raw="1"
                  declarations[1]: VariableDeclarator[48,60]
                    id: Identifier[48,49] name="c"
                    init: UnaryExpression[52,60] prefix operator="typeof"
                      argument: Identifier[59,60] name="b"
                test: UnaryExpression[62,64] prefix operator="!"
                  argument: Literal[63,64] value=1 raw="1"
                body: ContinueStatement[68,79]
                  label: Identifier[77,78] name="L"
            body[1]: ExpressionStatement[81,96]
              expression: CallExpression[81,95]
                callee: MemberExpression[81,92]
                  object: Identifier[81,88] name="console"
                  property: Identifier[89,92] name="log"
                arguments: Literal[93,94] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
!function () {
  L: for (var b = console.log(1), c = typeof b; !1;) continue L;
  console.log(2);
}();
```

## prints {"mode":"minify"}: code

```
!function(){L:for(var b=console.log(1),c=typeof b;!1;)continue L;console.log(2)}();
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
console.log(1),console.log(2);
```

## prints {"mode":"copy"}: code

```
!function () {
	L: for (var b = console.log(1), c = typeof b; !1; ) continue L;
	console.log(2);
}();

```
