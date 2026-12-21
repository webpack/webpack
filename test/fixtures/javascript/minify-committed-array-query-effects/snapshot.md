## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] [[13,14] ][14,15] ;[15,16] function[17,25] name[26,30] ([30,31] )[31,32] {[33,34] name[36,42] .[42,43] name[43,47] ([47,48] string[48,54|49,53]="left" )[54,55] ;[55,56] return[58,64] num[65,66] ;[66,67] }[68,69] var[70,73] name[74,78] =[79,80] [[81,82] name[82,86] ([86,87] )[87,88] ,[88,89] num[90,91] ][91,92] ;[92,93] name[94,101] .[101,102] name[102,105] ([105,106] [[106,107] ...[107,110] name[110,114] ,[114,115] num[116,117] ][117,118] [[118,119] num[119,120] ][120,121] ,[121,122] name[123,129] .[129,130] name[130,134] ([134,135] )[135,136] )[136,137] ;[137,138] end=139
```

## parses: tree

```
Program[0,139] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,10] name="events"
      init: ArrayExpression[13,15]
  body[1]: FunctionDeclaration[17,69]
    id: Identifier[26,30] name="step"
    body: BlockStatement[33,69]
      body[0]: ExpressionStatement[36,56]
        expression: CallExpression[36,55]
          callee: MemberExpression[36,47]
            object: Identifier[36,42] name="events"
            property: Identifier[43,47] name="push"
          arguments: Literal[48,54] value="left" raw="\"left\""
      body[1]: ReturnStatement[58,67]
        argument: Literal[65,66] value=4 raw="4"
  body[2]: VariableDeclaration[70,93] kind="var"
    declarations: VariableDeclarator[74,92]
      id: Identifier[74,78] name="list"
      init: ArrayExpression[81,92]
        elements[0]: CallExpression[82,88]
          callee: Identifier[82,86] name="step"
        elements[1]: Literal[90,91] value=5 raw="5"
  body[3]: ExpressionStatement[94,138]
    expression: CallExpression[94,137]
      callee: MemberExpression[94,105]
        object: Identifier[94,101] name="console"
        property: Identifier[102,105] name="log"
      arguments[0]: MemberExpression[106,121] computed
        object: ArrayExpression[106,118]
          elements[0]: SpreadElement[107,114]
            argument: Identifier[110,114] name="list"
          elements[1]: Literal[116,117] value=2 raw="2"
        property: Literal[119,120] value=1 raw="1"
      arguments[1]: CallExpression[123,136]
        callee: MemberExpression[123,134]
          object: Identifier[123,129] name="events"
          property: Identifier[130,134] name="join"
```

## prints {"mode":"beautify"}: code

```
var events = [];
function step() {
  events.push("left");
  return 4;
}
var list = [step(), 5];
console.log([...list, 2][1], events.join());
```

## prints {"mode":"minify"}: code

```
var events=[];function step(){events.push("left");return 4}var list=[step(),5];console.log([...list,2][1],events.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"sourceType":"script","module":false}: code

```
var events=[];console.log([(events.push("left"),4),5,2][1],events.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"sourceType":"module","module":true}: code

```
var e=[];console.log([(e.push("left"),4),5,2][1],e.join());
```

## prints {"mode":"copy"}: code

```
var events = [];
function step() {
	events.push("left");
	return 4;
}
var list = [step(), 5];
console.log([...list, 2][1], events.join());

```

## prints {"mode":"minify","compress":{"toplevel":true},"sourceType":"script","module":false,"mangle":true}: code

```
var events=[];console.log([(events.push("left"),4),5,2][1],events.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"sourceType":"script","module":true,"mangle":false}: code

```
var events=[];console.log([(events.push("left"),4),5,2][1],events.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"sourceType":"script","module":true,"mangle":true}: code

```
var events=[];console.log([(events.push("left"),4),5,2][1],events.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"sourceType":"module","module":false,"mangle":false}: code

```
var events=[];console.log([(events.push("left"),4),5,2][1],events.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"sourceType":"module","module":false,"mangle":true}: code

```
var e=[];console.log([(e.push("left"),4),5,2][1],e.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"sourceType":"module","module":true,"mangle":false}: code

```
var events=[];console.log([(events.push("left"),4),5,2][1],events.join());
```
