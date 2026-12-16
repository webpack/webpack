## tokenizes: tokens

```
comment[0,19|2,19|0,2]// !/~[24,25] ([25,26] function[26,34] ([35,36] name[36,39] )[39,40] {[41,42] name[48,51] ([51,52] string[52,58|53,57]="test" )[58,59] ;[59,60] }[65,66] )[66,67] ([67,68] name[68,71] )[71,72] ;[72,73] end=73
```

## parses: tree

```
Program[0,73] sourceType="module"
  body: ExpressionStatement[24,73]
    expression: UnaryExpression[24,72] prefix operator="!"
      argument: CallExpression[25,72]
        callee: FunctionExpression[26,66]
          params: Identifier[36,39] name="xyz"
          body: BlockStatement[41,66]
            body: ExpressionStatement[48,60]
              expression: CallExpression[48,59]
                callee: Identifier[48,51] name="xyz"
                arguments: Literal[52,58] value="test" raw="\"test\""
        arguments: Identifier[68,71] name="abc"
```

## prints {"mode":"beautify"}: code

```
!function (xyz) {
  xyz("test");
}(abc);
```

## prints {"mode":"minify"}: code

```
!function(xyz){xyz("test")}(abc);
```

## prints {"mode":"copy"}: code

```
// @ts-expect-error
				!(function (xyz) {
					xyz("test");
				})(abc);
```
