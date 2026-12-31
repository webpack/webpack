## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] name[19,26] .[26,27] name[27,30] ([30,31] string[31,37|32,36]="text" )[37,38] ;[38,39] return[41,47] string[48,51|49,50]="q" ;[51,52] }[53,54] name[55,62] .[62,63] name[63,66] ([66,67] `[67,68] template[68,69] ${[69,71] name[71,75] ([75,76] )[76,77] }[77,78] template[78,78] `[78,79] [[79,80] num[80,81] ][81,82] )[82,83] ;[83,84] name[85,91] .[91,92] name[92,101] [[101,102] num[102,103] ][103,104] =[105,106] string[107,118|108,117]="prototype" ;[118,119] name[120,127] .[127,128] name[128,131] ([131,132] `[132,133] template[133,134] ${[134,136] string[136,139|137,138]="q" }[139,140] template[140,140] `[140,141] [[141,142] num[142,143] ][143,144] )[144,145] ;[145,146] delete[147,153] name[154,160] .[160,161] name[161,170] [[170,171] num[171,172] ][172,173] ;[173,174] end=175
```

## parses: tree

```
Program[0,175] sourceType="module"
  body[0]: FunctionDeclaration[0,54]
    id: Identifier[9,13] name="text"
    body: BlockStatement[16,54]
      body[0]: ExpressionStatement[19,39]
        expression: CallExpression[19,38]
          callee: MemberExpression[19,30]
            object: Identifier[19,26] name="console"
            property: Identifier[27,30] name="log"
          arguments: Literal[31,37] value="text" raw="\"text\""
      body[1]: ReturnStatement[41,52]
        argument: Literal[48,51] value="q" raw="\"q\""
  body[1]: ExpressionStatement[55,84]
    expression: CallExpression[55,83]
      callee: MemberExpression[55,66]
        object: Identifier[55,62] name="console"
        property: Identifier[63,66] name="log"
      arguments: MemberExpression[67,82] computed
        object: TemplateLiteral[67,79]
          quasis[0]: TemplateElement[68,69] value={"raw":"a","cooked":"a"}
          quasis[1]: TemplateElement[78,78] value={"raw":"","cooked":""} tail
          expressions: CallExpression[71,77]
            callee: Identifier[71,75] name="text"
        property: Literal[80,81] value=9 raw="9"
  body[2]: ExpressionStatement[85,119]
    expression: AssignmentExpression[85,118] operator="="
      left: MemberExpression[85,104] computed
        object: MemberExpression[85,101]
          object: Identifier[85,91] name="String"
          property: Identifier[92,101] name="prototype"
        property: Literal[102,103] value=9 raw="9"
      right: Literal[107,118] value="prototype" raw="\"prototype\""
  body[3]: ExpressionStatement[120,146]
    expression: CallExpression[120,145]
      callee: MemberExpression[120,131]
        object: Identifier[120,127] name="console"
        property: Identifier[128,131] name="log"
      arguments: MemberExpression[132,144] computed
        object: TemplateLiteral[132,141]
          quasis[0]: TemplateElement[133,134] value={"raw":"a","cooked":"a"}
          quasis[1]: TemplateElement[140,140] value={"raw":"","cooked":""} tail
          expressions: Literal[136,139] value="q" raw="\"q\""
        property: Literal[142,143] value=9 raw="9"
  body[4]: ExpressionStatement[147,174]
    expression: UnaryExpression[147,173] prefix operator="delete"
      argument: MemberExpression[154,173] computed
        object: MemberExpression[154,170]
          object: Identifier[154,160] name="String"
          property: Identifier[161,170] name="prototype"
        property: Literal[171,172] value=9 raw="9"
```

## prints {"mode":"beautify"}: code

```
function text() {
  console.log("text");
  return "q";
}
console.log(`a${text()}`[9]);
String.prototype[9] = "prototype";
console.log(`a${"q"}`[9]);
delete String.prototype[9];
```

## prints {"mode":"minify"}: code

```
function text(){console.log("text");return"q"}console.log(`a${text()}`[9]);String.prototype[9]="prototype";console.log(`a${"q"}`[9]);delete String.prototype[9];
```

## prints {"mode":"minify","sourceType":"script","module":false,"mangle":false,"compress":{}}: code

```
function text(){return console.log("text"),"q"}console.log(`a${text()}`[9]),String.prototype[9]="prototype",console.log("aq"[9]),delete String.prototype[9];
```

## prints {"mode":"minify","sourceType":"module","module":false,"mangle":false,"compress":{}}: code

```
console.log(`a${console.log("text"),"q"}`[9]),String.prototype[9]="prototype",console.log("aq"[9]),delete String.prototype[9];
```

## prints {"mode":"copy"}: code

```
function text() {
	console.log("text");
	return "q";
}
console.log(`a${text()}`[9]);
String.prototype[9] = "prototype";
console.log(`a${"q"}`[9]);
delete String.prototype[9];

```
