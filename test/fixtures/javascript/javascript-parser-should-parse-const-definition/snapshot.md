## tokenizes: tokens

```
comment[0,35|2,35|0,2]// name[40,43] name[44,47] ,[47,48] name[49,52] ,[52,53] name[54,57] ;[57,58] comment[63,82|65,82|63,65]// name[87,90] ([90,91] string[91,97|92,96]="test" )[97,98] ;[98,99] comment[104,123|106,123|104,106]// name[128,131] .[131,132] name[132,135] ([135,136] string[136,142|137,141]="test" )[142,143] ;[143,144] comment[149,168|151,168|149,151]// name[173,176] .[176,177] name[177,180] .[180,181] name[181,184] ([184,185] string[185,191|186,190]="test" )[191,192] ;[192,193] name[198,201] ;[201,202] comment[207,226|209,226|207,209]// name[231,234] .[234,235] name[235,238] ;[238,239] end=239
```

## parses: tree

```
Program[0,239] sourceType="module"
  body[0]: VariableDeclaration[40,58] kind="let"
    declarations[0]: VariableDeclarator[44,47]
      id: Identifier[44,47] name="abc"
    declarations[1]: VariableDeclarator[49,52]
      id: Identifier[49,52] name="cde"
    declarations[2]: VariableDeclarator[54,57]
      id: Identifier[54,57] name="fgh"
  body[1]: ExpressionStatement[87,99]
    expression: CallExpression[87,98]
      callee: Identifier[87,90] name="abc"
      arguments: Literal[91,97] value="test" raw="\"test\""
  body[2]: ExpressionStatement[128,144]
    expression: CallExpression[128,143]
      callee: MemberExpression[128,135]
        object: Identifier[128,131] name="cde"
        property: Identifier[132,135] name="abc"
      arguments: Literal[136,142] value="test" raw="\"test\""
  body[3]: ExpressionStatement[173,193]
    expression: CallExpression[173,192]
      callee: MemberExpression[173,184]
        object: MemberExpression[173,180]
          object: Identifier[173,176] name="cde"
          property: Identifier[177,180] name="ddd"
        property: Identifier[181,184] name="abc"
      arguments: Literal[185,191] value="test" raw="\"test\""
  body[4]: ExpressionStatement[198,202]
    expression: Identifier[198,201] name="fgh"
  body[5]: ExpressionStatement[231,239]
    expression: MemberExpression[231,238]
      object: Identifier[231,234] name="fgh"
      property: Identifier[235,238] name="sub"
```

## prints {"mode":"beautify"}: code

```
let abc, cde, fgh;
abc("test");
cde.abc("test");
cde.ddd.abc("test");
fgh;
fgh.sub;
```

## prints {"mode":"minify"}: code

```
let abc,cde,fgh;abc("test");cde.abc("test");cde.ddd.abc("test");fgh;fgh.sub;
```

## prints {"mode":"copy"}: code

```
// eslint-disable-next-line one-var
				let abc, cde, fgh;
				// @ts-expect-error
				abc("test");
				// @ts-expect-error
				cde.abc("test");
				// @ts-expect-error
				cde.ddd.abc("test");
				fgh;
				// @ts-expect-error
				fgh.sub;
```
