## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,29] )[29,30] {[31,32] if[34,36] ([37,38] !/~[41,42] class[42,47] {[48,49] name[53,59] name[60,63] name[64,65] ([65,66] )[66,67] {[68,69] return[74,80] name[81,82] ;[82,83] }[87,88] }[91,92] .[92,93] name[93,94] )[96,97] return[100,106] ;[106,107] name[109,112] .[112,113] name[113,117] ([117,118] string[118,124|119,123]="made" )[124,125] ;[125,126] }[127,128] name[129,133] ([133,134] num[134,135] )[135,136] ;[136,137] name[138,142] ([142,143] num[143,144] )[144,145] ;[145,146] name[147,154] .[154,155] name[155,158] ([158,159] name[159,162] .[162,163] name[163,167] ([167,168] )[168,169] )[169,170] ;[170,171] end=172
```

## parses: tree

```
Program[0,172] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,128]
    id: Identifier[23,27] name="made"
    params: Identifier[28,29] name="x"
    body: BlockStatement[31,128]
      body[0]: IfStatement[34,107]
        test: UnaryExpression[41,94] prefix operator="!"
          argument: MemberExpression[42,94]
            object: ClassExpression[42,92]
              body: ClassBody[48,92]
                body: MethodDefinition[53,88] static kind="get"
                  key: Identifier[64,65] name="x"
                  value: FunctionExpression[65,88]
                    body: BlockStatement[68,88]
                      body: ReturnStatement[74,83]
                        argument: Identifier[81,82] name="x"
            property: Identifier[93,94] name="x"
        consequent: ReturnStatement[100,107]
      body[1]: ExpressionStatement[109,126]
        expression: CallExpression[109,125]
          callee: MemberExpression[109,117]
            object: Identifier[109,112] name="log"
            property: Identifier[113,117] name="push"
          arguments: Literal[118,124] value="made" raw="\"made\""
  body[2]: ExpressionStatement[129,137]
    expression: CallExpression[129,136]
      callee: Identifier[129,133] name="made"
      arguments: Literal[134,135] value=0 raw="0"
  body[3]: ExpressionStatement[138,146]
    expression: CallExpression[138,145]
      callee: Identifier[138,142] name="made"
      arguments: Literal[143,144] value=1 raw="1"
  body[4]: ExpressionStatement[147,171]
    expression: CallExpression[147,170]
      callee: MemberExpression[147,158]
        object: Identifier[147,154] name="console"
        property: Identifier[155,158] name="log"
      arguments: CallExpression[159,169]
        callee: MemberExpression[159,167]
          object: Identifier[159,162] name="log"
          property: Identifier[163,167] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function made(x) {
  if (
    !class {
      static get x() {
        return x;
      }
    }.x
  ) return;
  log.push("made");
}
made(0);
made(1);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function made(x){if(!class{static get x(){return x}}.x)return;log.push("made")}made(0);made(1);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function made(x){if(!!class{static get x(){return x}}.x)log.push("made")}made(0),made(1),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function made(x){if(!!class{static get x(){return x}}.x)log.push(`made`)}made(0),made(1),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function made(x) {
	if (
		!class {
			static get x() {
				return x;
			}
		}.x
	)
		return;
	log.push("made");
}
made(0);
made(1);
console.log(log.join());

```
