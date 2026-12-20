## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,15] ,[15,16] name[17,18] )[18,19] {[20,21] var[23,26] name[27,28] =[29,30] name[31,32] +/-[33,34] name[35,36] ;[36,37] return[39,45] {[46,47] name[50,53] name[54,59] ([59,60] )[60,61] {[62,63] name[67,74] .[74,75] name[75,78] ([78,79] string[79,84|80,83]="get" )[84,85] ;[85,86] return[90,96] num[97,98] ;[98,99] }[102,103] ,[103,104] name[107,113] :[113,114] name[115,116] }[118,119] ;[119,120] }[121,122] var[123,126] name[127,133] =[134,135] name[136,140] ([140,141] num[141,142] ,[142,143] num[144,145] )[145,146] ;[146,147] name[148,155] .[155,156] name[156,159] ([159,160] name[160,166] .[166,167] name[167,173] ,[173,174] name[175,181] .[181,182] name[182,187] )[187,188] ;[188,189] end=190
```

## parses: tree

```
Program[0,190] sourceType="module"
  body[0]: FunctionDeclaration[0,122]
    id: Identifier[9,13] name="make"
    params[0]: Identifier[14,15] name="x"
    params[1]: Identifier[17,18] name="y"
    body: BlockStatement[20,122]
      body[0]: VariableDeclaration[23,37] kind="var"
        declarations: VariableDeclarator[27,36]
          id: Identifier[27,28] name="z"
          init: BinaryExpression[31,36] operator="+"
            left: Identifier[31,32] name="x"
            right: Identifier[35,36] name="y"
      body[1]: ReturnStatement[39,120]
        argument: ObjectExpression[46,119]
          properties[0]: Property[50,103] kind="get"
            key: Identifier[54,59] name="value"
            value: FunctionExpression[59,103]
              body: BlockStatement[62,103]
                body[0]: ExpressionStatement[67,86]
                  expression: CallExpression[67,85]
                    callee: MemberExpression[67,78]
                      object: Identifier[67,74] name="console"
                      property: Identifier[75,78] name="log"
                    arguments: Literal[79,84] value="get" raw="\"get\""
                body[1]: ReturnStatement[90,99]
                  argument: Literal[97,98] value=7 raw="7"
          properties[1]: Property[107,116] kind="init"
            key: Identifier[107,113] name="result"
            value: Identifier[115,116] name="z"
  body[1]: VariableDeclaration[123,147] kind="var"
    declarations: VariableDeclarator[127,146]
      id: Identifier[127,133] name="object"
      init: CallExpression[136,146]
        callee: Identifier[136,140] name="make"
        arguments[0]: Literal[141,142] value=1 raw="1"
        arguments[1]: Literal[144,145] value=2 raw="2"
  body[2]: ExpressionStatement[148,189]
    expression: CallExpression[148,188]
      callee: MemberExpression[148,159]
        object: Identifier[148,155] name="console"
        property: Identifier[156,159] name="log"
      arguments[0]: MemberExpression[160,173]
        object: Identifier[160,166] name="object"
        property: Identifier[167,173] name="result"
      arguments[1]: MemberExpression[175,187]
        object: Identifier[175,181] name="object"
        property: Identifier[182,187] name="value"
```

## prints {"mode":"beautify"}: code

```
function make(x, y) {
  var z = x + y;
  return {
    get value() {
      console.log("get");
      return 7;
    },
    result: z,
  };
}
var object = make(1, 2);
console.log(object.result, object.value);
```

## prints {"mode":"minify"}: code

```
function make(x,y){var z=x+y;return{get value(){console.log("get");return 7},result:z}}var object=make(1,2);console.log(object.result,object.value);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function make(x,y){return{get value(){return console.log("get"),7},result:x+y}}var object=make(1,2);console.log(object.result,object.value);
```

## prints {"mode":"copy"}: code

```
function make(x, y) {
	var z = x + y;
	return {
		get value() {
			console.log("get");
			return 7;
		},
		result: z
	};
}
var object = make(1, 2);
console.log(object.result, object.value);

```
