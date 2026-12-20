## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] }[16,17] function[23,31] name[32,35] ([35,36] )[36,37] {[38,39] }[39,40] function[46,54] name[55,58] ([58,59] )[59,60] {[61,62] }[62,63] comment[68,87|70,87|68,70]// name[92,95] ([95,96] string[96,102|97,101]="test" )[102,103] ;[103,104] comment[109,128|111,128|109,111]// name[133,136] .[136,137] name[137,140] ([140,141] string[141,147|142,146]="test" )[147,148] ;[148,149] comment[154,173|156,173|154,156]// name[178,181] .[181,182] name[182,185] .[185,186] name[186,189] ([189,190] string[190,196|191,195]="test" )[196,197] ;[197,198] name[203,206] ;[206,207] comment[212,231|214,231|212,214]// name[236,239] .[239,240] name[240,243] ;[243,244] end=244
```

## parses: tree

```
Program[0,244] sourceType="module"
  body[0]: FunctionDeclaration[0,17]
    id: Identifier[9,12] name="abc"
    body: BlockStatement[15,17]
  body[1]: FunctionDeclaration[23,40]
    id: Identifier[32,35] name="cde"
    body: BlockStatement[38,40]
  body[2]: FunctionDeclaration[46,63]
    id: Identifier[55,58] name="fgh"
    body: BlockStatement[61,63]
  body[3]: ExpressionStatement[92,104]
    expression: CallExpression[92,103]
      callee: Identifier[92,95] name="abc"
      arguments: Literal[96,102] value="test" raw="\"test\""
  body[4]: ExpressionStatement[133,149]
    expression: CallExpression[133,148]
      callee: MemberExpression[133,140]
        object: Identifier[133,136] name="cde"
        property: Identifier[137,140] name="abc"
      arguments: Literal[141,147] value="test" raw="\"test\""
  body[5]: ExpressionStatement[178,198]
    expression: CallExpression[178,197]
      callee: MemberExpression[178,189]
        object: MemberExpression[178,185]
          object: Identifier[178,181] name="cde"
          property: Identifier[182,185] name="ddd"
        property: Identifier[186,189] name="abc"
      arguments: Literal[190,196] value="test" raw="\"test\""
  body[6]: ExpressionStatement[203,207]
    expression: Identifier[203,206] name="fgh"
  body[7]: ExpressionStatement[236,244]
    expression: MemberExpression[236,243]
      object: Identifier[236,239] name="fgh"
      property: Identifier[240,243] name="sub"
```

## prints {"mode":"beautify"}: code

```
function abc() {}

function cde() {}

function fgh() {}
abc("test");
cde.abc("test");
cde.ddd.abc("test");
fgh;
fgh.sub;
```

## prints {"mode":"minify"}: code

```
function abc(){}function cde(){}function fgh(){}abc("test");cde.abc("test");cde.ddd.abc("test");fgh;fgh.sub;
```

## prints {"mode":"copy"}: code

```
function abc() {}

				function cde() {}

				function fgh() {}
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
