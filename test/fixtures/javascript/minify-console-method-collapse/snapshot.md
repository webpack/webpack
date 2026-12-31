## tokenizes: tokens

```
name[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] function[15,23] name[24,28] ([28,29] )[29,30] {[31,32] name[34,39] ++/--[39,41] ;[41,42] return[44,50] {[51,52] name[53,58] :[58,59] name[60,65] }[66,67] ;[67,68] }[69,70] const[71,76] name[77,81] =[82,83] name[84,88] ([88,89] )[89,90] ;[90,91] name[92,99] .[99,100] name[100,103] ([103,104] name[104,108] .[108,109] name[109,114] )[114,115] ;[115,116] if[117,119] ([120,121] name[121,126] )[126,127] {[128,129] const[131,136] name[137,142] =[143,144] name[145,149] ([149,150] )[150,151] ;[151,152] name[154,161] .[161,162] name[162,165] ([165,166] name[166,171] .[171,172] name[172,177] ,[177,178] name[179,184] )[184,185] ;[185,186] }[187,188] end=189
```

## parses: tree

```
Program[0,189] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="let"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="count"
      init: Literal[12,13] value=0 raw="0"
  body[1]: FunctionDeclaration[15,70]
    id: Identifier[24,28] name="make"
    body: BlockStatement[31,70]
      body[0]: ExpressionStatement[34,42]
        expression: UpdateExpression[34,41] operator="++"
          argument: Identifier[34,39] name="count"
      body[1]: ReturnStatement[44,68]
        argument: ObjectExpression[51,67]
          properties: Property[53,65] kind="init"
            key: Identifier[53,58] name="value"
            value: Identifier[60,65] name="count"
  body[2]: VariableDeclaration[71,91] kind="const"
    declarations: VariableDeclarator[77,90]
      id: Identifier[77,81] name="made"
      init: CallExpression[84,90]
        callee: Identifier[84,88] name="make"
  body[3]: ExpressionStatement[92,116]
    expression: CallExpression[92,115]
      callee: MemberExpression[92,103]
        object: Identifier[92,99] name="console"
        property: Identifier[100,103] name="log"
      arguments: MemberExpression[104,114]
        object: Identifier[104,108] name="made"
        property: Identifier[109,114] name="value"
  body[4]: IfStatement[117,188]
    test: Identifier[121,126] name="count"
    consequent: BlockStatement[128,188]
      body[0]: VariableDeclaration[131,152] kind="const"
        declarations: VariableDeclarator[137,151]
          id: Identifier[137,142] name="again"
          init: CallExpression[145,151]
            callee: Identifier[145,149] name="make"
      body[1]: ExpressionStatement[154,186]
        expression: CallExpression[154,185]
          callee: MemberExpression[154,165]
            object: Identifier[154,161] name="console"
            property: Identifier[162,165] name="log"
          arguments[0]: MemberExpression[166,177]
            object: Identifier[166,171] name="again"
            property: Identifier[172,177] name="value"
          arguments[1]: Identifier[179,184] name="count"
```

## prints {"mode":"beautify"}: code

```
let count = 0;
function make() {
  count++;
  return { value: count };
}
const made = make();
console.log(made.value);
if (count) {
  const again = make();
  console.log(again.value, count);
}
```

## prints {"mode":"minify"}: code

```
let count=0;function make(){count++;return{value:count}}const made=make();console.log(made.value);if(count){const again=make();console.log(again.value,count)}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
let count=0;function make(){return count++,{value:count}}console.log(make().value),count&&console.log(make().value,count);
```

## prints {"mode":"copy"}: code

```
let count = 0;
function make() {
	count++;
	return { value: count };
}
const made = make();
console.log(made.value);
if (count) {
	const again = make();
	console.log(again.value, count);
}

```
