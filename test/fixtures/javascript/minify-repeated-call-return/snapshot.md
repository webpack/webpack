## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] )[21,22] {[23,24] while[26,31] ([32,33] name[33,38] </>/<=/>=[39,40] num[41,42] )[42,43] name[44,49] ++/--[49,51] ;[51,52] name[54,61] .[61,62] name[62,65] ([65,66] `[66,67] template[67,74] ${[74,76] name[76,81] }[81,82] template[82,82] `[82,83] )[83,84] ;[84,85] name[87,94] .[94,95] name[95,98] ([98,99] `[99,100] template[100,106] ${[106,108] ++/--[108,110] name[110,115] }[115,116] template[116,116] `[116,117] )[117,118] ;[118,119] return[121,127] {[128,129] name[130,135] }[136,137] ;[137,138] }[139,140] name[141,148] .[148,149] name[149,152] ([152,153] name[153,159] ([159,160] num[160,161] )[161,162] ,[162,163] name[164,170] ([170,171] num[171,172] )[172,173] )[173,174] ;[174,175] end=176
```

## parses: tree

```
Program[0,176] sourceType="module"
  body[0]: FunctionDeclaration[0,140]
    id: Identifier[9,15] name="report"
    params: Identifier[16,21] name="value"
    body: BlockStatement[23,140]
      body[0]: WhileStatement[26,52]
        test: BinaryExpression[33,42] operator="<"
          left: Identifier[33,38] name="value"
          right: Literal[41,42] value=1 raw="1"
        body: ExpressionStatement[44,52]
          expression: UpdateExpression[44,51] operator="++"
            argument: Identifier[44,49] name="value"
      body[1]: ExpressionStatement[54,85]
        expression: CallExpression[54,84]
          callee: MemberExpression[54,65]
            object: Identifier[54,61] name="console"
            property: Identifier[62,65] name="log"
          arguments: TemplateLiteral[66,83]
            quasis[0]: TemplateElement[67,74] value={"raw":"before ","cooked":"before "}
            quasis[1]: TemplateElement[82,82] value={"raw":"","cooked":""} tail
            expressions: Identifier[76,81] name="value"
      body[2]: ExpressionStatement[87,119]
        expression: CallExpression[87,118]
          callee: MemberExpression[87,98]
            object: Identifier[87,94] name="console"
            property: Identifier[95,98] name="log"
          arguments: TemplateLiteral[99,117]
            quasis[0]: TemplateElement[100,106] value={"raw":"after ","cooked":"after "}
            quasis[1]: TemplateElement[116,116] value={"raw":"","cooked":""} tail
            expressions: UpdateExpression[108,115] prefix operator="++"
              argument: Identifier[110,115] name="value"
      body[3]: ReturnStatement[121,138]
        argument: ObjectExpression[128,137]
          properties: Property[130,135] shorthand kind="init"
            key: Identifier[130,135] name="value"
            value: Identifier[130,135] name="value"
  body[1]: ExpressionStatement[141,175]
    expression: CallExpression[141,174]
      callee: MemberExpression[141,152]
        object: Identifier[141,148] name="console"
        property: Identifier[149,152] name="log"
      arguments[0]: CallExpression[153,162]
        callee: Identifier[153,159] name="report"
        arguments: Literal[160,161] value=2 raw="2"
      arguments[1]: CallExpression[164,173]
        callee: Identifier[164,170] name="report"
        arguments: Literal[171,172] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function report(value) {
  while (value < 1) value++;
  console.log(`before ${value}`);
  console.log(`after ${++value}`);
  return { value: value };
}
console.log(report(2), report(0));
```

## prints {"mode":"minify"}: code

```
function report(value){while(value<1)value++;console.log(`before ${value}`);console.log(`after ${++value}`);return{value:value}}console.log(report(2),report(0));
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020}: code

```
function report(e){for(;e<1;)e++;return console.log(`before ${e}`),console.log(`after ${++e}`),{value:e}}console.log(report(2),report(0));
```

## prints {"mode":"copy"}: code

```
function report(value) {
	while (value < 1) value++;
	console.log(`before ${value}`);
	console.log(`after ${++value}`);
	return { value };
}
console.log(report(2), report(0));

```
