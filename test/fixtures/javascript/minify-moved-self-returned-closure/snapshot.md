## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,19] ,[19,20] name[21,27] )[27,28] {[29,30] if[32,34] ([35,36] name[36,37] )[37,38] return[39,45] name[46,54] ([54,55] name[55,56] +/-[57,58] num[59,60] )[60,61] ;[61,62] return[64,70] function[71,79] ([80,81] )[81,82] {[83,84] return[87,93] name[94,102] .[102,103] name[103,107] +/-[108,109] string[110,113|111,112]=":" +/-[114,115] name[116,117] ++/--[117,119] ;[119,120] }[122,123] ;[123,124] }[125,126] var[127,130] name[131,138] =[139,140] name[141,149] ([149,150] num[150,151] )[151,152] ;[152,153] name[154,161] .[161,162] name[162,165] ([165,166] name[166,173] ([173,174] )[174,175] ,[175,176] name[177,184] ([184,185] )[185,186] )[186,187] ;[187,188] end=189
```

## parses: tree

```
Program[0,189] sourceType="module"
  body[0]: FunctionDeclaration[0,126]
    id: Identifier[9,17] name="retained"
    params[0]: Identifier[18,19] name="n"
    params[1]: Identifier[21,27] name="unused"
    body: BlockStatement[29,126]
      body[0]: IfStatement[32,62]
        test: Identifier[36,37] name="n"
        consequent: ReturnStatement[39,62]
          argument: CallExpression[46,61]
            callee: Identifier[46,54] name="retained"
            arguments: BinaryExpression[55,60] operator="-"
              left: Identifier[55,56] name="n"
              right: Literal[59,60] value=1 raw="1"
      body[1]: ReturnStatement[64,124]
        argument: FunctionExpression[71,123]
          body: BlockStatement[83,123]
            body: ReturnStatement[87,120]
              argument: BinaryExpression[94,119] operator="+"
                left: BinaryExpression[94,113] operator="+"
                  left: MemberExpression[94,107]
                    object: Identifier[94,102] name="retained"
                    property: Identifier[103,107] name="name"
                  right: Literal[110,113] value=":" raw="\":\""
                right: UpdateExpression[116,119] operator="++"
                  argument: Identifier[116,117] name="n"
  body[1]: VariableDeclaration[127,153] kind="var"
    declarations: VariableDeclarator[131,152]
      id: Identifier[131,138] name="closure"
      init: CallExpression[141,152]
        callee: Identifier[141,149] name="retained"
        arguments: Literal[150,151] value=2 raw="2"
  body[2]: ExpressionStatement[154,188]
    expression: CallExpression[154,187]
      callee: MemberExpression[154,165]
        object: Identifier[154,161] name="console"
        property: Identifier[162,165] name="log"
      arguments[0]: CallExpression[166,175]
        callee: Identifier[166,173] name="closure"
      arguments[1]: CallExpression[177,186]
        callee: Identifier[177,184] name="closure"
```

## prints {"mode":"beautify"}: code

```
function retained(n, unused) {
  if (n) return retained(n - 1);
  return function () {
    return retained.name + ":" + n++;
  };
}
var closure = retained(2);
console.log(closure(), closure());
```

## prints {"mode":"minify"}: code

```
function retained(n,unused){if(n)return retained(n-1);return function(){return retained.name+":"+n++}}var closure=retained(2);console.log(closure(),closure());
```

## prints {"mode":"minify","compress":{"toplevel":true,"keep_fargs":false},"mangle":false}: code

```
function retained(n){return n?retained(n-1):function(){return retained.name+":"+n++}}var closure=retained(2);console.log(closure(),closure());
```

## prints {"mode":"copy"}: code

```
function retained(n, unused) {
	if (n) return retained(n - 1);
	return function () {
		return retained.name + ":" + n++;
	};
}
var closure = retained(2);
console.log(closure(), closure());

```
