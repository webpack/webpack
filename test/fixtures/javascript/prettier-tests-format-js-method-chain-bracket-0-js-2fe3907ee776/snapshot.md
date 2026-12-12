## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] function[17,25] name[26,27] ([27,28] )[28,29] {[30,31] name[33,51] ([51,52] ([59,60] )[60,61] =>[62,64] {[65,66] name[75,80] =[81,82] name[83,92] .[92,93] name[93,97] ([97,98] name[98,102] ,[102,103] string[104,147|105,146]="someLongStringThatPushesThisTextReallyFar" )[147,148] [[148,149] num[149,150] ][150,151] ;[151,152] }[159,160] )[165,166] ;[166,167] }[170,171] }[172,173] end=174
```

## parses: tree

```
Program[0,174] sourceType="module"
  body: FunctionDeclaration[0,173]
    id: Identifier[9,10] name="a"
    body: BlockStatement[13,173]
      body: FunctionDeclaration[17,171]
        id: Identifier[26,27] name="b"
        body: BlockStatement[30,171]
          body: ExpressionStatement[33,167]
            expression: CallExpression[33,166]
              callee: Identifier[33,51] name="queryThenMutateDOM"
              arguments: ArrowFunctionExpression[59,160]
                body: BlockStatement[65,160]
                  body: ExpressionStatement[75,152]
                    expression: AssignmentExpression[75,151] operator="="
                      left: Identifier[75,80] name="title"
                      right: MemberExpression[83,151] computed
                        object: CallExpression[83,148]
                          callee: MemberExpression[83,97]
                            object: Identifier[83,92] name="SomeThing"
                            property: Identifier[93,97] name="call"
                          arguments[0]: Identifier[98,102] name="root"
                          arguments[1]: Literal[104,147] value="someLongStringThatPushesThisTextReallyFar" raw="'someLongStringThatPushesThisTextReallyFar'"
                        property: Literal[149,150] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function a() {
  function b() {
    queryThenMutateDOM(
      () => {
        title =
          SomeThing.call(root, "someLongStringThatPushesThisTextReallyFar")[0];
      }
    );
  }
}
```

## prints {"mode":"minify"}: code

```
function a(){function b(){queryThenMutateDOM(()=>{title=SomeThing.call(root,"someLongStringThatPushesThisTextReallyFar")[0]})}}
```

## prints {"mode":"copy"}: code

```
function a() {
  function b() {
	queryThenMutateDOM(
      () => {
        title = SomeThing.call(root, 'someLongStringThatPushesThisTextReallyFar')[0];
      }
    );
  }
}

```
