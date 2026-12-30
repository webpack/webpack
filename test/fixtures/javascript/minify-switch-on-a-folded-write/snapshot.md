## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,33] )[33,34] {[35,36] function[38,46] name[47,51] ([51,52] )[52,53] {[54,55] name[58,63] =[64,65] name[66,71] +/-[72,73] num[74,75] ;[75,76] return[79,85] name[86,91] ;[91,92] }[94,95] switch[97,103] ([104,105] name[105,109] ([109,110] )[110,111] )[111,112] {[113,114] case[117,121] num[122,123] :[123,124] name[128,131] .[131,132] name[132,136] ([136,137] string[137,142|138,141]="two" ,[142,143] name[144,149] )[149,150] ;[150,151] break[155,160] ;[160,161] default[164,171] :[171,172] name[176,179] .[179,180] name[180,184] ([184,185] string[185,192|186,191]="other" ,[192,193] name[194,199] )[199,200] ;[200,201] }[203,204] }[205,206] name[207,211] ([211,212] num[212,213] )[213,214] ;[214,215] name[216,220] ([220,221] num[221,222] )[222,223] ;[223,224] name[225,232] .[232,233] name[233,236] ([236,237] name[237,240] .[240,241] name[241,245] ([245,246] )[246,247] )[247,248] ;[248,249] end=250
```

## parses: tree

```
Program[0,250] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,206]
    id: Identifier[23,27] name="pick"
    params: Identifier[28,33] name="value"
    body: BlockStatement[35,206]
      body[0]: FunctionDeclaration[38,95]
        id: Identifier[47,51] name="next"
        body: BlockStatement[54,95]
          body[0]: ExpressionStatement[58,76]
            expression: AssignmentExpression[58,75] operator="="
              left: Identifier[58,63] name="value"
              right: BinaryExpression[66,75] operator="+"
                left: Identifier[66,71] name="value"
                right: Literal[74,75] value=1 raw="1"
          body[1]: ReturnStatement[79,92]
            argument: Identifier[86,91] name="value"
      body[1]: SwitchStatement[97,204]
        discriminant: CallExpression[105,111]
          callee: Identifier[105,109] name="next"
        cases[0]: SwitchCase[117,161]
          test: Literal[122,123] value=2 raw="2"
          consequent[0]: ExpressionStatement[128,151]
            expression: CallExpression[128,150]
              callee: MemberExpression[128,136]
                object: Identifier[128,131] name="log"
                property: Identifier[132,136] name="push"
              arguments[0]: Literal[137,142] value="two" raw="\"two\""
              arguments[1]: Identifier[144,149] name="value"
          consequent[1]: BreakStatement[155,161]
        cases[1]: SwitchCase[164,201]
          consequent: ExpressionStatement[176,201]
            expression: CallExpression[176,200]
              callee: MemberExpression[176,184]
                object: Identifier[176,179] name="log"
                property: Identifier[180,184] name="push"
              arguments[0]: Literal[185,192] value="other" raw="\"other\""
              arguments[1]: Identifier[194,199] name="value"
  body[2]: ExpressionStatement[207,215]
    expression: CallExpression[207,214]
      callee: Identifier[207,211] name="pick"
      arguments: Literal[212,213] value=1 raw="1"
  body[3]: ExpressionStatement[216,224]
    expression: CallExpression[216,223]
      callee: Identifier[216,220] name="pick"
      arguments: Literal[221,222] value=5 raw="5"
  body[4]: ExpressionStatement[225,249]
    expression: CallExpression[225,248]
      callee: MemberExpression[225,236]
        object: Identifier[225,232] name="console"
        property: Identifier[233,236] name="log"
      arguments: CallExpression[237,247]
        callee: MemberExpression[237,245]
          object: Identifier[237,240] name="log"
          property: Identifier[241,245] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function pick(value) {
  function next() {
    value = value + 1;
    return value;
  }
  switch (next()) {
    case 2:
      log.push("two", value);
      break;
    default:
      log.push("other", value);
  }
}
pick(1);
pick(5);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function pick(value){function next(){value=value+1;return value}switch(next()){case 2:log.push("two",value);break;default:log.push("other",value)}}pick(1);pick(5);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function pick(e){switch(e+=1){case 2:log.push("two",e);break;default:log.push("other",e)}}pick(1),pick(5),console.log(log.join());
```

## prints {"mode":"minify","compress":{"module":true,"passes":2},"mangle":false,"module":true,"sourceType":"module"}: code

```
var log=[];function pick(value){switch(value+=1){case 2:log.push("two",value);break;default:log.push("other",value)}}pick(1),pick(5),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function pick(value) {
	function next() {
		value = value + 1;
		return value;
	}
	switch (next()) {
		case 2:
			log.push("two", value);
			break;
		default:
			log.push("other", value);
	}
}
pick(1);
pick(5);
console.log(log.join());

```
