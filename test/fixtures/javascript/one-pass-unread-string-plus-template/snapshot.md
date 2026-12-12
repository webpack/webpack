## tokenizes: tokens

```
comment[0,77|2,77|0,2]// var[78,81] name[82,87] =[88,89] {[90,91] name[93,101] ([101,102] )[102,103] {[104,105] name[108,115] .[115,116] name[116,119] ([119,120] string[120,131|121,130]="converted" )[131,132] ;[132,133] return[136,142] string[143,150|144,149]="value" ;[150,151] }[153,154] }[155,156] ;[156,157] function[158,166] name[167,173] ([173,174] )[174,175] {[176,177] string[179,191|180,190]="\r\rprefix" +/-[192,193] `[194,195] template[195,195] ${[195,197] name[197,202] }[202,203] template[203,203] `[203,204] ;[204,205] `[207,208] template[208,208] ${[208,210] name[210,215] }[215,216] template[216,216] `[216,217] +/-[218,219] string[220,228|221,227]="suffix" ;[228,229] string[231,240|232,239]="wrapped" +/-[241,242] `[243,244] template[244,245] ${[245,247] name[247,252] }[252,253] template[253,254] ${[254,256] name[256,261] }[261,262] template[262,262] `[262,263] ;[263,264] return[266,272] string[273,281|274,280]="before" ;[281,282] }[283,284] comment[285,348|287,348|285,287]// function[349,357] name[358,362] ([362,363] )[363,364] {[365,366] string[368,375|369,374]="plain" +/-[376,377] `[378,379] template[379,383] `[383,384] ;[384,385] return[387,393] string[394,400|395,399]="read" +/-[401,402] `[403,404] template[404,404] ${[404,406] name[406,411] }[411,412] template[412,412] `[412,413] ;[413,414] }[415,416] name[417,424] .[424,425] name[425,428] ([428,429] name[429,435] ([435,436] )[436,437] ,[437,438] name[439,443] ([443,444] )[444,445] )[445,446] ;[446,447] end=448
```

## parses: tree

```
Program[0,448] sourceType="module"
  body[0]: VariableDeclaration[78,157] kind="var"
    declarations: VariableDeclarator[82,156]
      id: Identifier[82,87] name="value"
      init: ObjectExpression[90,156]
        properties: Property[93,154] method kind="init"
          key: Identifier[93,101] name="toString"
          value: FunctionExpression[101,154]
            body: BlockStatement[104,154]
              body[0]: ExpressionStatement[108,133]
                expression: CallExpression[108,132]
                  callee: MemberExpression[108,119]
                    object: Identifier[108,115] name="console"
                    property: Identifier[116,119] name="log"
                  arguments: Literal[120,131] value="converted" raw="\"converted\""
              body[1]: ReturnStatement[136,151]
                argument: Literal[143,150] value="value" raw="\"value\""
  body[1]: FunctionDeclaration[158,284]
    id: Identifier[167,173] name="before"
    body: BlockStatement[176,284]
      body[0]: ExpressionStatement[179,205]
        expression: BinaryExpression[179,204] operator="+"
          left: Literal[179,191] value="\r\rprefix" raw="\"\\r\\rprefix\""
          right: TemplateLiteral[194,204]
            quasis[0]: TemplateElement[195,195] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[203,203] value={"raw":"","cooked":""} tail
            expressions: Identifier[197,202] name="value"
      body[1]: ExpressionStatement[207,229]
        expression: BinaryExpression[207,228] operator="+"
          left: TemplateLiteral[207,217]
            quasis[0]: TemplateElement[208,208] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[216,216] value={"raw":"","cooked":""} tail
            expressions: Identifier[210,215] name="value"
          right: Literal[220,228] value="suffix" raw="\"suffix\""
      body[2]: ExpressionStatement[231,264]
        expression: BinaryExpression[231,263] operator="+"
          left: Literal[231,240] value="wrapped" raw="\"wrapped\""
          right: TemplateLiteral[243,263]
            quasis[0]: TemplateElement[244,245] value={"raw":"a","cooked":"a"}
            quasis[1]: TemplateElement[253,254] value={"raw":"b","cooked":"b"}
            quasis[2]: TemplateElement[262,262] value={"raw":"","cooked":""} tail
            expressions[0]: Identifier[247,252] name="value"
            expressions[1]: Identifier[256,261] name="value"
      body[3]: ReturnStatement[266,282]
        argument: Literal[273,281] value="before" raw="\"before\""
  body[2]: FunctionDeclaration[349,416]
    id: Identifier[358,362] name="read"
    body: BlockStatement[365,416]
      body[0]: ExpressionStatement[368,385]
        expression: BinaryExpression[368,384] operator="+"
          left: Literal[368,375] value="plain" raw="\"plain\""
          right: TemplateLiteral[378,384]
            quasis: TemplateElement[379,383] value={"raw":"text","cooked":"text"} tail
      body[1]: ReturnStatement[387,414]
        argument: BinaryExpression[394,413] operator="+"
          left: Literal[394,400] value="read" raw="\"read\""
          right: TemplateLiteral[403,413]
            quasis[0]: TemplateElement[404,404] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[412,412] value={"raw":"","cooked":""} tail
            expressions: Identifier[406,411] name="value"
  body[3]: ExpressionStatement[417,447]
    expression: CallExpression[417,446]
      callee: MemberExpression[417,428]
        object: Identifier[417,424] name="console"
        property: Identifier[425,428] name="log"
      arguments[0]: CallExpression[429,437]
        callee: Identifier[429,435] name="before"
      arguments[1]: CallExpression[439,445]
        callee: Identifier[439,443] name="read"
```

## prints {"mode":"beautify"}: code

```
var value =
  {
    toString() {
      console.log("converted");
      return "value";
    }
  };
function before() {
  "\r\rprefix" + `${value}`;
  `${value}` + "suffix";
  "wrapped" + `a${value}b${value}`;
  return "before";
}
function read() {
  "plain" + `text`;
  return "read" + `${value}`;
}
console.log(before(), read());
```

## prints {"mode":"minify"}: code

```
var value={toString(){console.log("converted");return"value"}};function before(){"\r\rprefix"+`${value}`;`${value}`+"suffix";"wrapped"+`a${value}b${value}`;return"before"}function read(){"plain"+`text`;return"read"+`${value}`}console.log(before(),read());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var value={toString:()=>(console.log("converted"),"value")};function before(){return`${value}`,`${value}`,`${value}${value}`,"before"}function read(){return`read${value}`}console.log(before(),read());
```

## prints {"mode":"minify","compress":{}}: code

```
var value={toString:()=>(console.log("converted"),"value")};function before(){return`${value}`,`${value}`,`${value}${value}`,"before"}function read(){return`read${value}`}console.log(before(),read());
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false}: code

```
var value={toString:()=>(console.log("converted"),"value")};function before(){return`${value}`,`${value}`,`${value}${value}`,"before"}function read(){return`read${value}`}console.log(before(),read());
```

## prints {"mode":"copy"}: code

```
// A string added to a template nobody reads runs what the template converts.
var value = {
	toString() {
		console.log("converted");
		return "value";
	}
};
function before() {
	"\r\rprefix" + `${value}`;
	`${value}` + "suffix";
	"wrapped" + `a${value}b${value}`;
	return "before";
}
// Read, it stays a string; a template converting nothing goes.
function read() {
	"plain" + `text`;
	return "read" + `${value}`;
}
console.log(before(), read());

```
