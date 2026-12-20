## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] name[12,19] .[19,20] name[20,23] ;[23,24] function[25,33] name[34,38] ([38,39] )[39,40] {[41,42] name[44,51] .[51,52] name[52,55] =[56,57] ([58,59] name[59,64] )[64,65] =>[66,68] name[69,72] ([72,73] string[73,83|74,82]="replaced" ,[83,84] name[85,90] )[90,91] ;[91,92] return[94,100] {[101,102] name[103,108] :[108,109] num[110,111] }[112,113] ;[113,114] }[115,116] const[117,122] name[123,127] =[128,129] name[130,134] ([134,135] )[135,136] ;[136,137] name[138,145] .[145,146] name[146,149] ([149,150] name[150,154] .[154,155] name[155,160] )[160,161] ;[161,162] name[163,170] .[170,171] name[171,174] =[175,176] name[177,180] ;[180,181] end=182
```

## parses: tree

```
Program[0,182] sourceType="module"
  body[0]: VariableDeclaration[0,24] kind="const"
    declarations: VariableDeclarator[6,23]
      id: Identifier[6,9] name="log"
      init: MemberExpression[12,23]
        object: Identifier[12,19] name="console"
        property: Identifier[20,23] name="log"
  body[1]: FunctionDeclaration[25,116]
    id: Identifier[34,38] name="make"
    body: BlockStatement[41,116]
      body[0]: ExpressionStatement[44,92]
        expression: AssignmentExpression[44,91] operator="="
          left: MemberExpression[44,55]
            object: Identifier[44,51] name="console"
            property: Identifier[52,55] name="log"
          right: ArrowFunctionExpression[58,91] expression
            params: Identifier[59,64] name="value"
            body: CallExpression[69,91]
              callee: Identifier[69,72] name="log"
              arguments[0]: Literal[73,83] value="replaced" raw="\"replaced\""
              arguments[1]: Identifier[85,90] name="value"
      body[1]: ReturnStatement[94,114]
        argument: ObjectExpression[101,113]
          properties: Property[103,111] kind="init"
            key: Identifier[103,108] name="value"
            value: Literal[110,111] value=1 raw="1"
  body[2]: VariableDeclaration[117,137] kind="const"
    declarations: VariableDeclarator[123,136]
      id: Identifier[123,127] name="made"
      init: CallExpression[130,136]
        callee: Identifier[130,134] name="make"
  body[3]: ExpressionStatement[138,162]
    expression: CallExpression[138,161]
      callee: MemberExpression[138,149]
        object: Identifier[138,145] name="console"
        property: Identifier[146,149] name="log"
      arguments: MemberExpression[150,160]
        object: Identifier[150,154] name="made"
        property: Identifier[155,160] name="value"
  body[4]: ExpressionStatement[163,181]
    expression: AssignmentExpression[163,180] operator="="
      left: MemberExpression[163,174]
        object: Identifier[163,170] name="console"
        property: Identifier[171,174] name="log"
      right: Identifier[177,180] name="log"
```

## prints {"mode":"beautify"}: code

```
const log = console.log;
function make() {
  console.log = (value) => log("replaced", value);
  return { value: 1 };
}
const made = make();
console.log(made.value);
console.log = log;
```

## prints {"mode":"minify"}: code

```
const log=console.log;function make(){console.log=value=>log("replaced",value);return{value:1}}const made=make();console.log(made.value);console.log=log;
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
let log=console.log,made=(console.log=value=>log("replaced",value),{value:1});console.log(made.value),console.log=log;
```

## prints {"mode":"copy"}: code

```
const log = console.log;
function make() {
	console.log = (value) => log("replaced", value);
	return { value: 1 };
}
const made = make();
console.log(made.value);
console.log = log;

```
