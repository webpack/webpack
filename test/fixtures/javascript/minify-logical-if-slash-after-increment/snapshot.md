## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,26] ([26,27] )[27,28] {[29,30] return[32,38] num[39,40] ;[40,41] }[42,43] function[44,52] name[53,60] ([60,61] name[61,62] ,[62,63] name[64,65] )[65,66] {[67,68] if[70,72] ([73,74] name[74,77] `[77,78] template[78,78] ${[78,80] name[80,81] ++/--[81,83] /[84,85] name[86,87] }[87,88] template[88,88] `[88,89] ||[90,92] name[93,96] `[96,97] template[97,99] `[99,100] )[100,101] name[102,105] .[105,106] name[106,110] ([110,111] string[111,120|112,119]="divided" )[120,121] ;[121,122] }[123,124] name[125,132] ([132,133] num[133,134] ,[134,135] num[136,137] )[137,138] ;[138,139] name[140,147] .[147,148] name[148,151] ([151,152] name[152,155] .[155,156] name[156,160] ([160,161] )[161,162] )[162,163] ;[163,164] end=165
```

## parses: tree

```
Program[0,165] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,43]
    id: Identifier[23,26] name="tag"
    body: BlockStatement[29,43]
      body: ReturnStatement[32,41]
        argument: Literal[39,40] value=1 raw="1"
  body[2]: FunctionDeclaration[44,124]
    id: Identifier[53,60] name="divided"
    params[0]: Identifier[61,62] name="a"
    params[1]: Identifier[64,65] name="b"
    body: BlockStatement[67,124]
      body: IfStatement[70,122]
        test: LogicalExpression[74,100] operator="||"
          left: TaggedTemplateExpression[74,89]
            tag: Identifier[74,77] name="tag"
            quasi: TemplateLiteral[77,89]
              quasis[0]: TemplateElement[78,78] value={"raw":"","cooked":""}
              quasis[1]: TemplateElement[88,88] value={"raw":"","cooked":""} tail
              expressions: BinaryExpression[80,87] operator="/"
                left: UpdateExpression[80,83] operator="++"
                  argument: Identifier[80,81] name="a"
                right: Identifier[86,87] name="b"
          right: TaggedTemplateExpression[93,100]
            tag: Identifier[93,96] name="tag"
            quasi: TemplateLiteral[96,100]
              quasis: TemplateElement[97,99] value={"raw":"/}","cooked":"/}"} tail
        consequent: ExpressionStatement[102,122]
          expression: CallExpression[102,121]
            callee: MemberExpression[102,110]
              object: Identifier[102,105] name="log"
              property: Identifier[106,110] name="push"
            arguments: Literal[111,120] value="divided" raw="\"divided\""
  body[3]: ExpressionStatement[125,139]
    expression: CallExpression[125,138]
      callee: Identifier[125,132] name="divided"
      arguments[0]: Literal[133,134] value=4 raw="4"
      arguments[1]: Literal[136,137] value=2 raw="2"
  body[4]: ExpressionStatement[140,164]
    expression: CallExpression[140,163]
      callee: MemberExpression[140,151]
        object: Identifier[140,147] name="console"
        property: Identifier[148,151] name="log"
      arguments: CallExpression[152,162]
        callee: MemberExpression[152,160]
          object: Identifier[152,155] name="log"
          property: Identifier[156,160] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function tag() {
  return 1;
}
function divided(a, b) {
  if (tag`${a++ / b}` || tag`/}`) log.push("divided");
}
divided(4, 2);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function tag(){return 1}function divided(a,b){if(tag`${a++/b}`||tag`/}`)log.push("divided")}divided(4,2);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function tag(){return 1}function divided(a,b){if(tag`${a++/b}`||tag`/}`)log.push("divided")}divided(4,2),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function tag(){return 1}function divided(a,b){if(tag`${a++/b}`||tag`/}`)log.push(`divided`)}divided(4,2),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function tag() {
	return 1;
}
function divided(a, b) {
	if (tag`${a++ / b}` || tag`/}`) log.push("divided");
}
divided(4, 2);
console.log(log.join());

```
