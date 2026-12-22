## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] name[20,23] name[24,29] =[30,31] name[32,37] ([37,38] )[38,39] ;[39,40] return[42,48] [[49,50] class[53,58] {[59,60] name[64,70] name[71,72] =[73,74] name[75,81] ([81,82] )[82,83] ;[83,84] }[87,88] ,[88,89] name[92,97] ][99,100] ;[100,101] }[102,103] function[104,112] name[113,118] ([118,119] )[119,120] {[121,122] name[124,131] .[131,132] name[132,135] ([135,136] string[136,143|137,142]="first" )[143,144] ;[144,145] return[147,153] num[154,155] ;[155,156] }[157,158] function[159,167] name[168,174] ([174,175] )[175,176] {[177,178] name[180,187] .[187,188] name[188,191] ([191,192] string[192,200|193,199]="second" )[200,201] ;[201,202] }[203,204] name[205,210] ([210,211] )[211,212] ;[212,213] end=214
```

## parses: tree

```
Program[0,214] sourceType="module"
  body[0]: FunctionDeclaration[0,103]
    id: Identifier[9,14] name="build"
    body: BlockStatement[17,103]
      body[0]: VariableDeclaration[20,40] kind="let"
        declarations: VariableDeclarator[24,39]
          id: Identifier[24,29] name="value"
          init: CallExpression[32,39]
            callee: Identifier[32,37] name="first"
      body[1]: ReturnStatement[42,101]
        argument: ArrayExpression[49,100]
          elements[0]: ClassExpression[53,88]
            body: ClassBody[59,88]
              body: PropertyDefinition[64,84] static
                key: Identifier[71,72] name="x"
                value: CallExpression[75,83]
                  callee: Identifier[75,81] name="second"
          elements[1]: Identifier[92,97] name="value"
  body[1]: FunctionDeclaration[104,158]
    id: Identifier[113,118] name="first"
    body: BlockStatement[121,158]
      body[0]: ExpressionStatement[124,145]
        expression: CallExpression[124,144]
          callee: MemberExpression[124,135]
            object: Identifier[124,131] name="console"
            property: Identifier[132,135] name="log"
          arguments: Literal[136,143] value="first" raw="\"first\""
      body[1]: ReturnStatement[147,156]
        argument: Literal[154,155] value=1 raw="1"
  body[2]: FunctionDeclaration[159,204]
    id: Identifier[168,174] name="second"
    body: BlockStatement[177,204]
      body: ExpressionStatement[180,202]
        expression: CallExpression[180,201]
          callee: MemberExpression[180,191]
            object: Identifier[180,187] name="console"
            property: Identifier[188,191] name="log"
          arguments: Literal[192,200] value="second" raw="\"second\""
  body[3]: ExpressionStatement[205,213]
    expression: CallExpression[205,212]
      callee: Identifier[205,210] name="build"
```

## prints {"mode":"beautify"}: code

```
function build() {
  let value = first();
  return [
    class {
      static x=second();
    },
    value
  ];
}
function first() {
  console.log("first");
  return 1;
}
function second() {
  console.log("second");
}
build();
```

## prints {"mode":"minify"}: code

```
function build(){let value=first();return[class{static x=second()},value]}function first(){console.log("first");return 1}function second(){console.log("second")}build();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log("first"),console.log("second");
```

## prints {"mode":"copy"}: code

```
function build() {
	let value = first();
	return [
		class {
			static x = second();
		},
		value
	];
}
function first() {
	console.log("first");
	return 1;
}
function second() {
	console.log("second");
}
build();

```
