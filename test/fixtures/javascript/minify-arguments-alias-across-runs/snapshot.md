## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] )[21,22] {[23,24] for[26,29] ([30,31] var[31,34] name[35,40] ;[40,41] ([42,43] name[43,48] =[49,50] name[51,56] )[56,57] ,[57,58] name[59,66] .[66,67] name[67,70] ([70,71] name[71,80] ,[80,81] num[82,83] ,[83,84] num[85,86] )[86,87] &&[88,90] name[91,96] ==/!=/===/!==[97,100] name[101,106] ;[106,107] )[108,109] return[112,118] true[119,123] ;[123,124] return[126,132] false[133,138] ;[138,139] }[140,141] name[142,149] .[149,150] name[150,153] ([153,154] name[154,160] ([160,161] num[161,162] )[162,163] )[163,164] ;[164,165] end=166
```

## parses: tree

```
Program[0,166] sourceType="module"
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
              arguments[0]: Identifier[71,80] name="arguments"
              arguments[1]: Literal[82,83] value=0 raw="0"
              arguments[2]: Literal[85,86] value=5 raw="5"
            right: BinaryExpression[91,106] operator="!=="
              left: Identifier[91,96] name="saved"
              right: Identifier[101,106] name="value"
        body: ReturnStatement[112,124]
          argument: Literal[119,123] value=true raw="true"
      body[1]: ReturnStatement[126,139]
        argument: Literal[133,138] value=false raw="false"
  body[1]: ExpressionStatement[142,165]
    expression: CallExpression[142,164]
      callee: MemberExpression[142,153]
        object: Identifier[142,149] name="console"
        property: Identifier[150,153] name="log"
      arguments: CallExpression[154,163]
        callee: Identifier[154,160] name="mapped"
        arguments: Literal[161,162] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function mapped(value) {
  for (
    var saved; saved = value, Reflect.set(arguments, 0, 5) && saved !== value;
  ) return true;
  return false;
}
console.log(mapped(1));
```

## prints {"mode":"minify"}: code

```
function mapped(value){for(var saved;saved=value,Reflect.set(arguments,0,5)&&saved!==value;)return true;return false}console.log(mapped(1));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function mapped(e){for(var a;a=e,Reflect.set(arguments,0,5)&&a!==e;)return!0;return!1}console.log(mapped(1));
```

## prints {"mode":"copy"}: code

```
function mapped(value) {
	for (var saved; (saved = value), Reflect.set(arguments, 0, 5) && saved !== value; )
		return true;
	return false;
}
console.log(mapped(1));

```
