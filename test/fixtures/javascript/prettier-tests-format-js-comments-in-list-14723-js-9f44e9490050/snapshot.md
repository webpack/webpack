## tokenizes: tokens

```
function[0,8] name[9,20] ([20,21] name[21,26] ,[26,27] name[28,34] )[34,35] {[36,37] name[41,54] ([54,55] [[55,56] name[69,74] .[74,75] name[75,82] ([82,83] )[83,84] .[84,85] name[85,89] ([89,90] comment[109,136|111,136|109,111]// )[153,154] ,[154,155] name[168,174] .[174,175] name[175,182] ([182,183] )[183,184] .[184,185] name[185,189] ([189,190] name[205,208] ([208,209] ([209,210] name[210,211] )[211,212] =>[213,215] name[216,223] .[223,224] name[224,227] ([227,228] name[228,229] )[229,230] )[230,231] )[244,245] ,[245,246] ][255,256] )[256,257] }[258,259] end=260
```

## parses: tree

```
Program[0,260] sourceType="module"
  body: FunctionDeclaration[0,259]
    id: Identifier[9,20] name="doSomething"
    params[0]: Identifier[21,26] name="first"
    params[1]: Identifier[28,34] name="second"
    body: BlockStatement[36,259]
      body: ExpressionStatement[41,257]
        expression: CallExpression[41,257]
          callee: Identifier[41,54] name="combineLatest"
          arguments: ArrayExpression[55,256]
            elements[0]: CallExpression[69,154]
              callee: MemberExpression[69,89]
                object: CallExpression[69,84]
                  callee: MemberExpression[69,82]
                    object: Identifier[69,74] name="first"
                    property: Identifier[75,82] name="watchIt"
                property: Identifier[85,89] name="pipe"
            elements[1]: CallExpression[168,245]
              callee: MemberExpression[168,189]
                object: CallExpression[168,184]
                  callee: MemberExpression[168,182]
                    object: Identifier[168,174] name="second"
                    property: Identifier[175,182] name="watchIt"
                property: Identifier[185,189] name="pipe"
              arguments: CallExpression[205,231]
                callee: Identifier[205,208] name="tap"
                arguments: ArrowFunctionExpression[209,230] expression
                  params: Identifier[210,211] name="x"
                  body: CallExpression[216,230]
                    callee: MemberExpression[216,227]
                      object: Identifier[216,223] name="console"
                      property: Identifier[224,227] name="log"
                    arguments: Identifier[228,229] name="x"
```

## prints {"mode":"beautify"}: code

```
function doSomething(first, second) {
  combineLatest(
    [first.watchIt().pipe(), second.watchIt().pipe(tap((x) => console.log(x)))]
  );
}
```

## prints {"mode":"minify"}: code

```
function doSomething(first,second){combineLatest([first.watchIt().pipe(),second.watchIt().pipe(tap(x=>console.log(x)))])}
```

## prints {"mode":"copy"}: code

```
function doSomething(first, second) {
  	combineLatest([
            first.watchIt().pipe(
                  // tap(x => console.log(x))
                ),
            second.watchIt().pipe(
              tap((x) => console.log(x))
            ),
        ])
}

```
