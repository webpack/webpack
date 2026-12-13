## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] )[21,22] {[23,24] for[26,29] ([30,31] var[31,34] name[35,40] ;[40,41] ([42,43] name[43,48] =[49,50] name[51,56] )[56,57] ,[57,58] name[59,66] .[66,67] name[67,70] ([70,71] name[71,80] ,[80,81] num[82,83] ,[83,84] num[85,86] )[86,87] &&[88,90] name[91,96] ==/!=/===/!==[97,100] name[101,106] ;[106,107] )[108,109] return[112,118] true[119,123] ;[123,124] return[126,132] false[133,138] ;[138,139] }[140,141] var[142,145] name[146,155] =[156,157] [[158,159] num[159,160] ][160,161] ;[161,162] name[163,170] .[170,171] name[171,174] ([174,175] name[175,181] ([181,182] num[182,183] )[183,184] )[184,185] ;[185,186] end=187
```

## parses: tree

```
Program[0,187] sourceType="module"
  body[0]: FunctionDeclaration[0,141]
    id: Identifier[9,15] name="mapped"
    params: Identifier[16,21] name="value"
    body: BlockStatement[23,141]
      body[0]: ForStatement[26,124]
        init: VariableDeclaration[31,40] kind="var"
          declarations: VariableDeclarator[35,40]
            id: Identifier[35,40] name="saved"
        test: SequenceExpression[42,106]
          expressions[0]: AssignmentExpression[43,56] operator="="
            left: Identifier[43,48] name="saved"
            right: Identifier[51,56] name="value"
          expressions[1]: LogicalExpression[59,106] operator="&&"
            left: CallExpression[59,87]
              callee: MemberExpression[59,70]
                object: Identifier[59,66] name="Reflect"
                property: Identifier[67,70] name="set"
              arguments[0]: Identifier[71,80] name="argumentz"
              arguments[1]: Literal[82,83] value=0 raw="0"
              arguments[2]: Literal[85,86] value=5 raw="5"
            right: BinaryExpression[91,106] operator="!=="
              left: Identifier[91,96] name="saved"
              right: Identifier[101,106] name="value"
        body: ReturnStatement[112,124]
          argument: Literal[119,123] value=true raw="true"
      body[1]: ReturnStatement[126,139]
        argument: Literal[133,138] value=false raw="false"
  body[1]: VariableDeclaration[142,162] kind="var"
    declarations: VariableDeclarator[146,161]
      id: Identifier[146,155] name="argumentz"
      init: ArrayExpression[158,161]
        elements: Literal[159,160] value=1 raw="1"
  body[2]: ExpressionStatement[163,186]
    expression: CallExpression[163,185]
      callee: MemberExpression[163,174]
        object: Identifier[163,170] name="console"
        property: Identifier[171,174] name="log"
      arguments: CallExpression[175,184]
        callee: Identifier[175,181] name="mapped"
        arguments: Literal[182,183] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function mapped(value) {
  for (
    var saved; saved = value, Reflect.set(argumentz, 0, 5) && saved !== value;
  ) return true;
  return false;
}
var argumentz = [1];
console.log(mapped(1));
```

## prints {"mode":"minify"}: code

```
function mapped(value){for(var saved;saved=value,Reflect.set(argumentz,0,5)&&saved!==value;)return true;return false}var argumentz=[1];console.log(mapped(1));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function mapped(e){for(;Reflect.set(argumentz,0,5)&&e!==e;)return!0;return!1}var argumentz=[1];console.log(mapped(1));
```

## prints {"mode":"copy"}: code

```
function mapped(value) {
	for (var saved; (saved = value), Reflect.set(argumentz, 0, 5) && saved !== value; )
		return true;
	return false;
}
var argumentz = [1];
console.log(mapped(1));

```
