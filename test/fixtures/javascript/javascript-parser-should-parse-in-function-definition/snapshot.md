## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] name[11,14] ,[14,15] name[16,19] ,[19,20] name[21,24] )[24,25] {[26,27] comment[33,52|35,52|33,35]// name[58,61] ([61,62] string[62,68|63,67]="test" )[68,69] ;[69,70] comment[76,95|78,95|76,78]// name[101,104] .[104,105] name[105,108] ([108,109] string[109,115|110,114]="test" )[115,116] ;[116,117] comment[123,142|125,142|123,125]// name[148,151] .[151,152] name[152,155] .[155,156] name[156,159] ([159,160] string[160,166|161,165]="test" )[166,167] ;[167,168] name[174,177] ;[177,178] comment[184,203|186,203|184,186]// name[209,212] .[212,213] name[213,216] ;[216,217] }[222,223] )[223,224] ([224,225] )[225,226] ;[226,227] end=227
```

## parses: tree

```
Program[0,227] sourceType="module"
  body: ExpressionStatement[0,227]
    expression: CallExpression[0,226]
      callee: FunctionExpression[1,223]
        params[0]: Identifier[11,14] name="abc"
        params[1]: Identifier[16,19] name="cde"
        params[2]: Identifier[21,24] name="fgh"
        body: BlockStatement[26,223]
          body[0]: ExpressionStatement[58,70]
            expression: CallExpression[58,69]
              callee: Identifier[58,61] name="abc"
              arguments: Literal[62,68] value="test" raw="\"test\""
          body[1]: ExpressionStatement[101,117]
            expression: CallExpression[101,116]
              callee: MemberExpression[101,108]
                object: Identifier[101,104] name="cde"
                property: Identifier[105,108] name="abc"
              arguments: Literal[109,115] value="test" raw="\"test\""
          body[2]: ExpressionStatement[148,168]
            expression: CallExpression[148,167]
              callee: MemberExpression[148,159]
                object: MemberExpression[148,155]
                  object: Identifier[148,151] name="cde"
                  property: Identifier[152,155] name="ddd"
                property: Identifier[156,159] name="abc"
              arguments: Literal[160,166] value="test" raw="\"test\""
          body[3]: ExpressionStatement[174,178]
            expression: Identifier[174,177] name="fgh"
          body[4]: ExpressionStatement[209,217]
            expression: MemberExpression[209,216]
              object: Identifier[209,212] name="fgh"
              property: Identifier[213,216] name="sub"
```

## prints {"mode":"beautify"}: code

```
(
  function (abc, cde, fgh) {
    abc("test");
    cde.abc("test");
    cde.ddd.abc("test");
    fgh;
    fgh.sub;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(abc,cde,fgh){abc("test");cde.abc("test");cde.ddd.abc("test");fgh;fgh.sub})();
```

## prints {"mode":"copy"}: code

```
(function (abc, cde, fgh) {
					// @ts-expect-error
					abc("test");
					// @ts-expect-error
					cde.abc("test");
					// @ts-expect-error
					cde.ddd.abc("test");
					fgh;
					// @ts-expect-error
					fgh.sub;
				})();
```
