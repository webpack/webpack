## tokenizes: tokens

```
comment[0,19|2,19|0,2]// !/~[24,25] function[25,33] ([34,35] name[35,38] )[38,39] {[40,41] name[47,50] ([50,51] string[51,57|52,56]="test" )[57,58] ;[58,59] }[64,65] .[65,66] name[66,70] ([70,71] name[71,74] ,[74,75] name[76,79] )[79,80] ;[80,81] end=81
```

## parses: tree

```
Program[0,81] sourceType="module"
  body: ExpressionStatement[24,81]
    expression: UnaryExpression[24,80] prefix operator="!"
      argument: CallExpression[25,80]
        callee: MemberExpression[25,70]
          object: FunctionExpression[25,65]
            params: Identifier[35,38] name="xyz"
            body: BlockStatement[40,65]
              body: ExpressionStatement[47,59]
                expression: CallExpression[47,58]
                  callee: Identifier[47,50] name="xyz"
                  arguments: Literal[51,57] value="test" raw="\"test\""
          property: Identifier[66,70] name="call"
        arguments[0]: Identifier[71,74] name="fgh"
        arguments[1]: Identifier[76,79] name="abc"
```

## prints {"mode":"beautify"}: code

```
!function (xyz) {
  xyz("test");
}.call(fgh, abc);
```

## prints {"mode":"minify"}: code

```
!function(xyz){xyz("test")}.call(fgh,abc);
```

## prints {"mode":"copy"}: code

```
// @ts-expect-error
				!function (xyz) {
					xyz("test");
				}.call(fgh, abc);
```
