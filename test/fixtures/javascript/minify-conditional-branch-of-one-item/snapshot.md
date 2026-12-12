## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,30] ([30,31] )[31,32] {[33,34] }[34,35] function[36,44] name[45,48] ([48,49] name[49,56] )[56,57] {[58,59] name[61,64] .[64,65] name[65,69] ([69,70] name[70,77] [[77,78] num[78,79] ][79,80] )[80,81] ;[81,82] }[83,84] function[85,93] name[94,97] ([97,98] name[98,102] )[102,103] {[104,105] if[107,109] ([110,111] name[111,115] )[115,116] name[117,124] ([124,125] )[125,126] ,[126,127] name[128,131] `[131,132] template[132,134] `[134,135] ;[135,136] else[138,142] name[143,150] ([150,151] )[151,152] ,[152,153] name[154,157] `[157,158] template[158,161] `[161,162] ;[162,163] }[164,165] name[166,169] ([169,170] num[170,171] )[171,172] ;[172,173] name[174,177] ([177,178] num[178,179] )[179,180] ;[180,181] name[182,189] .[189,190] name[190,193] ([193,194] name[194,197] .[197,198] name[198,202] ([202,203] )[203,204] )[204,205] ;[205,206] end=207
```

## parses: tree

```
Program[0,207] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,35]
    id: Identifier[23,30] name="nothing"
    body: BlockStatement[33,35]
  body[2]: FunctionDeclaration[36,84]
    id: Identifier[45,48] name="tag"
    params: Identifier[49,56] name="strings"
    body: BlockStatement[58,84]
      body: ExpressionStatement[61,82]
        expression: CallExpression[61,81]
          callee: MemberExpression[61,69]
            object: Identifier[61,64] name="log"
            property: Identifier[65,69] name="push"
          arguments: MemberExpression[70,80] computed
            object: Identifier[70,77] name="strings"
            property: Literal[78,79] value=0 raw="0"
  body[3]: FunctionDeclaration[85,165]
    id: Identifier[94,97] name="run"
    params: Identifier[98,102] name="flag"
    body: BlockStatement[104,165]
      body: IfStatement[107,163]
        test: Identifier[111,115] name="flag"
        consequent: ExpressionStatement[117,136]
          expression: SequenceExpression[117,135]
            expressions[0]: CallExpression[117,126]
              callee: Identifier[117,124] name="nothing"
            expressions[1]: TaggedTemplateExpression[128,135]
              tag: Identifier[128,131] name="tag"
              quasi: TemplateLiteral[131,135]
                quasis: TemplateElement[132,134] value={"raw":"on","cooked":"on"} tail
        alternate: ExpressionStatement[143,163]
          expression: SequenceExpression[143,162]
            expressions[0]: CallExpression[143,152]
              callee: Identifier[143,150] name="nothing"
            expressions[1]: TaggedTemplateExpression[154,162]
              tag: Identifier[154,157] name="tag"
              quasi: TemplateLiteral[157,162]
                quasis: TemplateElement[158,161] value={"raw":"off","cooked":"off"} tail
  body[4]: ExpressionStatement[166,173]
    expression: CallExpression[166,172]
      callee: Identifier[166,169] name="run"
      arguments: Literal[170,171] value=1 raw="1"
  body[5]: ExpressionStatement[174,181]
    expression: CallExpression[174,180]
      callee: Identifier[174,177] name="run"
      arguments: Literal[178,179] value=0 raw="0"
  body[6]: ExpressionStatement[182,206]
    expression: CallExpression[182,205]
      callee: MemberExpression[182,193]
        object: Identifier[182,189] name="console"
        property: Identifier[190,193] name="log"
      arguments: CallExpression[194,204]
        callee: MemberExpression[194,202]
          object: Identifier[194,197] name="log"
          property: Identifier[198,202] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function nothing() {}
function tag(strings) {
  log.push(strings[0]);
}
function run(flag) {
  if (flag) nothing(), tag`on`; else nothing(), tag`off`;
}
run(1);
run(0);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function nothing(){}function tag(strings){log.push(strings[0])}function run(flag){if(flag)nothing(),tag`on`;else nothing(),tag`off`}run(1);run(0);console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];function tag(strings){log.push(strings[0])}function run(flag){flag?tag`on`:tag`off`}run(1),run(0),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function nothing() {}
function tag(strings) {
	log.push(strings[0]);
}
function run(flag) {
	if (flag) nothing(), tag`on`;
	else nothing(), tag`off`;
}
run(1);
run(0);
console.log(log.join());

```
