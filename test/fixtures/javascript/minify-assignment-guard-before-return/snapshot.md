## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,18] ,[18,19] name[20,26] )[26,27] {[28,29] if[31,33] ([34,35] name[35,39] )[39,40] name[41,47] .[47,48] name[48,49] =[50,51] name[52,58] .[58,59] name[59,60] ;[60,61] return[63,69] name[70,76] ;[76,77] }[78,79] var[80,83] name[84,90] =[91,92] {[93,94] name[96,99] name[100,101] ([101,102] )[102,103] {[104,105] name[108,115] .[115,116] name[116,119] ([119,120] string[120,126|121,125]="read" )[126,127] ;[127,128] return[131,137] num[138,139] ;[139,140] }[142,143] ,[143,144] name[146,149] name[150,151] ([151,152] name[152,157] )[157,158] {[159,160] name[163,170] .[170,171] name[171,174] ([174,175] string[175,182|176,181]="write" ,[182,183] name[184,189] )[189,190] ;[190,191] }[193,194] }[195,196] ;[196,197] name[198,205] .[205,206] name[206,209] ([209,210] name[210,214] ([214,215] false[215,220] ,[220,221] name[222,228] )[228,229] ==/!=/===/!==[230,233] name[234,240] ,[240,241] name[242,246] ([246,247] true[247,251] ,[251,252] name[253,259] )[259,260] ==/!=/===/!==[261,264] name[265,271] )[271,272] ;[272,273] end=274
```

## parses: tree

```
Program[0,274] sourceType="module"
  body[0]: FunctionDeclaration[0,79]
    id: Identifier[9,13] name="pick"
    params[0]: Identifier[14,18] name="test"
    params[1]: Identifier[20,26] name="object"
    body: BlockStatement[28,79]
      body[0]: IfStatement[31,61]
        test: Identifier[35,39] name="test"
        consequent: ExpressionStatement[41,61]
          expression: AssignmentExpression[41,60] operator="="
            left: MemberExpression[41,49]
              object: Identifier[41,47] name="object"
              property: Identifier[48,49] name="x"
            right: MemberExpression[52,60]
              object: Identifier[52,58] name="object"
              property: Identifier[59,60] name="y"
      body[1]: ReturnStatement[63,77]
        argument: Identifier[70,76] name="object"
  body[1]: VariableDeclaration[80,197] kind="var"
    declarations: VariableDeclarator[84,196]
      id: Identifier[84,90] name="object"
      init: ObjectExpression[93,196]
        properties[0]: Property[96,143] kind="get"
          key: Identifier[100,101] name="y"
          value: FunctionExpression[101,143]
            body: BlockStatement[104,143]
              body[0]: ExpressionStatement[108,128]
                expression: CallExpression[108,127]
                  callee: MemberExpression[108,119]
                    object: Identifier[108,115] name="console"
                    property: Identifier[116,119] name="log"
                  arguments: Literal[120,126] value="read" raw="\"read\""
              body[1]: ReturnStatement[131,140]
                argument: Literal[138,139] value=7 raw="7"
        properties[1]: Property[146,194] kind="set"
          key: Identifier[150,151] name="x"
          value: FunctionExpression[151,194]
            params: Identifier[152,157] name="value"
            body: BlockStatement[159,194]
              body: ExpressionStatement[163,191]
                expression: CallExpression[163,190]
                  callee: MemberExpression[163,174]
                    object: Identifier[163,170] name="console"
                    property: Identifier[171,174] name="log"
                  arguments[0]: Literal[175,182] value="write" raw="\"write\""
                  arguments[1]: Identifier[184,189] name="value"
  body[2]: ExpressionStatement[198,273]
    expression: CallExpression[198,272]
      callee: MemberExpression[198,209]
        object: Identifier[198,205] name="console"
        property: Identifier[206,209] name="log"
      arguments[0]: BinaryExpression[210,240] operator="==="
        left: CallExpression[210,229]
          callee: Identifier[210,214] name="pick"
          arguments[0]: Literal[215,220] value=false raw="false"
          arguments[1]: Identifier[222,228] name="object"
        right: Identifier[234,240] name="object"
      arguments[1]: BinaryExpression[242,271] operator="==="
        left: CallExpression[242,260]
          callee: Identifier[242,246] name="pick"
          arguments[0]: Literal[247,251] value=true raw="true"
          arguments[1]: Identifier[253,259] name="object"
        right: Identifier[265,271] name="object"
```

## prints {"mode":"beautify"}: code

```
function pick(test, object) {
  if (test) object.x = object.y;
  return object;
}
var object =
  {
    get y() {
      console.log("read");
      return 7;
    },
    set x(value) {
      console.log("write", value);
    }
  };
console.log(pick(false, object) === object, pick(true, object) === object);
```

## prints {"mode":"minify"}: code

```
function pick(test,object){if(test)object.x=object.y;return object}var object={get y(){console.log("read");return 7},set x(value){console.log("write",value)}};console.log(pick(false,object)===object,pick(true,object)===object);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function pick(test,object){return test&&(object.x=object.y),object}var object={get y(){return console.log("read"),7},set x(value){console.log("write",value)}};console.log(pick(!1,object)===object,pick(!0,object)===object);
```

## prints {"mode":"copy"}: code

```
function pick(test, object) {
	if (test) object.x = object.y;
	return object;
}
var object = {
	get y() {
		console.log("read");
		return 7;
	},
	set x(value) {
		console.log("write", value);
	}
};
console.log(pick(false, object) === object, pick(true, object) === object);

```
