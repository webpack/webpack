## tokenizes: tokens

```
comment[0,19|2,19|0,2]// !/~[24,25] function[25,33] ([34,35] )[35,36] {[37,38] comment[44,63|46,63|44,46]// this[69,73] .[73,74] name[74,77] ;[77,78] }[83,84] .[84,85] name[85,89] ([89,90] name[90,93] )[93,94] ;[94,95] end=95
```

## parses: tree

```
Program[0,95] sourceType="module"
  body: ExpressionStatement[24,95]
    expression: UnaryExpression[24,94] prefix operator="!"
      argument: CallExpression[25,94]
        callee: MemberExpression[25,89]
          object: FunctionExpression[25,84]
            body: BlockStatement[37,84]
              body: ExpressionStatement[69,78]
                expression: MemberExpression[69,77]
                  object: ThisExpression[69,73]
                  property: Identifier[74,77] name="sub"
          property: Identifier[85,89] name="call"
        arguments: Identifier[90,93] name="ijk"
```

## prints {"mode":"beautify"}: code

```
!function () {
  this.sub;
}.call(ijk);
```

## prints {"mode":"minify"}: code

```
!function(){this.sub}.call(ijk);
```

## prints {"mode":"copy"}: code

```
// @ts-expect-error
				!function () {
					// @ts-expect-error
					this.sub;
				}.call(ijk);
```
