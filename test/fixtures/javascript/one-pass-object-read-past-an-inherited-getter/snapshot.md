## tokenizes: tokens

```
name[0,6] .[6,7] name[7,21] ([21,22] name[22,28] .[28,29] name[29,38] ,[38,39] string[40,43|41,42]="b" ,[43,44] {[45,46] name[48,51] ([51,52] )[52,53] {[54,55] this[58,62] .[62,63] name[63,64] =[65,66] num[67,68] ;[68,69] return[72,78] num[79,80] ;[80,81] }[83,84] ,[84,85] name[87,99] :[99,100] true[101,105] }[106,107] )[107,108] ;[108,109] function[110,118] name[119,120] ([120,121] )[121,122] {[123,124] const[126,131] name[132,133] =[134,135] {[136,137] name[138,139] :[139,140] num[141,142] }[143,144] ;[144,145] return[147,153] [[154,155] name[155,156] .[156,157] name[157,158] ,[158,159] name[160,161] .[161,162] name[162,163] ][163,164] ;[164,165] }[166,167] name[168,175] .[175,176] name[176,179] ([179,180] name[180,181] ([181,182] )[182,183] )[183,184] ;[184,185] end=186
```

## parses: tree

```
Program[0,186] sourceType="module"
  body[0]: ExpressionStatement[0,109]
    expression: CallExpression[0,108]
      callee: MemberExpression[0,21]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,21] name="defineProperty"
      arguments[0]: MemberExpression[22,38]
        object: Identifier[22,28] name="Object"
        property: Identifier[29,38] name="prototype"
      arguments[1]: Literal[40,43] value="b" raw="\"b\""
      arguments[2]: ObjectExpression[45,107]
        properties[0]: Property[48,84] method kind="init"
          key: Identifier[48,51] name="get"
          value: FunctionExpression[51,84]
            body: BlockStatement[54,84]
              body[0]: ExpressionStatement[58,69]
                expression: AssignmentExpression[58,68] operator="="
                  left: MemberExpression[58,64]
                    object: ThisExpression[58,62]
                    property: Identifier[63,64] name="x"
                  right: Literal[67,68] value=2 raw="2"
              body[1]: ReturnStatement[72,81]
                argument: Literal[79,80] value=5 raw="5"
        properties[1]: Property[87,105] kind="init"
          key: Identifier[87,99] name="configurable"
          value: Literal[101,105] value=true raw="true"
  body[1]: FunctionDeclaration[110,167]
    id: Identifier[119,120] name="f"
    body: BlockStatement[123,167]
      body[0]: VariableDeclaration[126,145] kind="const"
        declarations: VariableDeclarator[132,144]
          id: Identifier[132,133] name="o"
          init: ObjectExpression[136,144]
            properties: Property[138,142] kind="init"
              key: Identifier[138,139] name="x"
              value: Literal[141,142] value=1 raw="1"
      body[1]: ReturnStatement[147,165]
        argument: ArrayExpression[154,164]
          elements[0]: MemberExpression[155,158]
            object: Identifier[155,156] name="o"
            property: Identifier[157,158] name="b"
          elements[1]: MemberExpression[160,163]
            object: Identifier[160,161] name="o"
            property: Identifier[162,163] name="x"
  body[2]: ExpressionStatement[168,185]
    expression: CallExpression[168,184]
      callee: MemberExpression[168,179]
        object: Identifier[168,175] name="console"
        property: Identifier[176,179] name="log"
      arguments: CallExpression[180,183]
        callee: Identifier[180,181] name="f"
```

## prints {"mode":"beautify"}: code

```
Object.defineProperty(
  Object.prototype,
  "b",
  {
    get() {
      this.x = 2;
      return 5;
    },
    configurable: true,
  }
);
function f() {
  const o = { x: 1 };
  return [o.b, o.x];
}
console.log(f());
```

## prints {"mode":"minify"}: code

```
Object.defineProperty(Object.prototype,"b",{get(){this.x=2;return 5},configurable:true});function f(){const o={x:1};return[o.b,o.x]}console.log(f());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Object.defineProperty(Object.prototype,"b",{get(){return this.x=2,5},configurable:!0});function f(){let o={x:1};return[o.b,o.x]}console.log(f());
```

## prints {"mode":"copy"}: code

```
Object.defineProperty(Object.prototype, "b", {
	get() {
		this.x = 2;
		return 5;
	},
	configurable: true
});
function f() {
	const o = { x: 1 };
	return [o.b, o.x];
}
console.log(f());

```
