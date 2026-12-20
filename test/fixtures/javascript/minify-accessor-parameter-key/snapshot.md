## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,17] )[17,18] {[19,20] return[22,28] {[29,30] name[33,36] [[37,38] name[38,41] ][41,42] ([42,43] )[43,44] {[45,46] return[50,56] name[57,60] ;[60,61] }[64,65] ,[65,66] name[69,72] [[73,74] name[74,77] ][77,78] ([78,79] name[79,84] =[85,86] name[87,90] )[90,91] {[92,93] name[97,104] .[104,105] name[105,108] ([108,109] name[109,114] )[114,115] ;[115,116] }[119,120] }[122,123] ;[123,124] }[125,126] const[127,132] name[133,139] =[140,141] name[142,146] ([146,147] string[147,154|148,153]="value" )[154,155] ;[155,156] name[157,164] .[164,165] name[165,168] ([168,169] name[169,175] .[175,176] name[176,181] )[181,182] ;[182,183] name[184,190] .[190,191] name[191,196] =[197,198] name[199,208] ;[208,209] end=210
```

## parses: tree

```
Program[0,210] sourceType="module"
  body[0]: FunctionDeclaration[0,126]
    id: Identifier[9,13] name="make"
    params: Identifier[14,17] name="key"
    body: BlockStatement[19,126]
      body: ReturnStatement[22,124]
        argument: ObjectExpression[29,123]
          properties[0]: Property[33,65] computed kind="get"
            key: Identifier[38,41] name="key"
            value: FunctionExpression[42,65]
              body: BlockStatement[45,65]
                body: ReturnStatement[50,61]
                  argument: Identifier[57,60] name="key"
          properties[1]: Property[69,120] computed kind="set"
            key: Identifier[74,77] name="key"
            value: FunctionExpression[78,120]
              params: AssignmentPattern[79,90]
                left: Identifier[79,84] name="value"
                right: Identifier[87,90] name="key"
              body: BlockStatement[92,120]
                body: ExpressionStatement[97,116]
                  expression: CallExpression[97,115]
                    callee: MemberExpression[97,108]
                      object: Identifier[97,104] name="console"
                      property: Identifier[105,108] name="log"
                    arguments: Identifier[109,114] name="value"
  body[1]: VariableDeclaration[127,156] kind="const"
    declarations: VariableDeclarator[133,155]
      id: Identifier[133,139] name="object"
      init: CallExpression[142,155]
        callee: Identifier[142,146] name="make"
        arguments: Literal[147,154] value="value" raw="\"value\""
  body[2]: ExpressionStatement[157,183]
    expression: CallExpression[157,182]
      callee: MemberExpression[157,168]
        object: Identifier[157,164] name="console"
        property: Identifier[165,168] name="log"
      arguments: MemberExpression[169,181]
        object: Identifier[169,175] name="object"
        property: Identifier[176,181] name="value"
  body[3]: ExpressionStatement[184,209]
    expression: AssignmentExpression[184,208] operator="="
      left: MemberExpression[184,196]
        object: Identifier[184,190] name="object"
        property: Identifier[191,196] name="value"
      right: Identifier[199,208] name="undefined"
```

## prints {"mode":"beautify"}: code

```
function make(key) {
  return {
    get [key]() {
      return key;
    },
    set [key](value = key) {
      console.log(value);
    },
  };
}
const object = make("value");
console.log(object.value);
object.value = undefined;
```

## prints {"mode":"minify"}: code

```
function make(key){return{get[key](){return key},set[key](value=key){console.log(value)}}}const object=make("value");console.log(object.value);object.value=undefined;
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
let object={get value(){return"value"},set value(value="value"){console.log(value)}};console.log(object.value),object.value=void 0;
```

## prints {"mode":"copy"}: code

```
function make(key) {
	return {
		get [key]() {
			return key;
		},
		set [key](value = key) {
			console.log(value);
		}
	};
}
const object = make("value");
console.log(object.value);
object.value = undefined;

```
