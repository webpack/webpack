## tokenizes: tokens

```
const[0,5] name[6,11] =[12,13] name[14,19] =>[20,22] name[23,28] +/-[29,30] name[31,36] ;[36,37] const[38,43] name[44,49] =[50,51] name[52,57] ;[57,58] function[59,67] name[68,76] ([76,77] name[77,82] )[82,83] {[84,85] return[87,93] name[94,99] ;[99,100] }[101,102] function[103,111] name[112,119] ([119,120] name[120,125] )[125,126] {[127,128] return[130,136] name[137,145] ([145,146] name[146,151] )[151,152] ;[152,153] }[154,155] function[156,164] name[165,173] ([173,174] )[174,175] {[176,177] name[179,186] .[186,187] name[187,190] ([190,191] string[191,201|192,200]="argument" )[201,202] ;[202,203] return[205,211] num[212,213] ;[213,214] }[215,216] name[217,224] .[224,225] name[225,228] ([228,229] name[229,236] ([236,237] name[237,242] )[242,243] .[243,244] name[244,248] ([248,249] num[249,250] ,[250,251] name[252,260] ([260,261] )[261,262] )[262,263] )[263,264] ;[264,265] end=266
```

## parses: tree

```
Program[0,266] sourceType="module"
  body[0]: VariableDeclaration[0,37] kind="const"
    declarations: VariableDeclarator[6,36]
      id: Identifier[6,11] name="twice"
      init: ArrowFunctionExpression[14,36] expression
        params: Identifier[14,19] name="value"
        body: BinaryExpression[23,36] operator="+"
          left: Identifier[23,28] name="value"
          right: Identifier[31,36] name="value"
  body[1]: VariableDeclaration[38,58] kind="const"
    declarations: VariableDeclarator[44,57]
      id: Identifier[44,49] name="alias"
      init: Identifier[52,57] name="twice"
  body[2]: FunctionDeclaration[59,102]
    id: Identifier[68,76] name="identity"
    params: Identifier[77,82] name="value"
    body: BlockStatement[84,102]
      body: ReturnStatement[87,100]
        argument: Identifier[94,99] name="value"
  body[3]: FunctionDeclaration[103,155]
    id: Identifier[112,119] name="forward"
    params: Identifier[120,125] name="value"
    body: BlockStatement[127,155]
      body: ReturnStatement[130,153]
        argument: CallExpression[137,152]
          callee: Identifier[137,145] name="identity"
          arguments: Identifier[146,151] name="value"
  body[4]: FunctionDeclaration[156,216]
    id: Identifier[165,173] name="argument"
    body: BlockStatement[176,216]
      body[0]: ExpressionStatement[179,203]
        expression: CallExpression[179,202]
          callee: MemberExpression[179,190]
            object: Identifier[179,186] name="console"
            property: Identifier[187,190] name="log"
          arguments: Literal[191,201] value="argument" raw="\"argument\""
      body[1]: ReturnStatement[205,214]
        argument: Literal[212,213] value=1 raw="1"
  body[5]: ExpressionStatement[217,265]
    expression: CallExpression[217,264]
      callee: MemberExpression[217,228]
        object: Identifier[217,224] name="console"
        property: Identifier[225,228] name="log"
      arguments: CallExpression[229,263]
        callee: MemberExpression[229,248]
          object: CallExpression[229,243]
            callee: Identifier[229,236] name="forward"
            arguments: Identifier[237,242] name="alias"
          property: Identifier[244,248] name="call"
        arguments[0]: Literal[249,250] value=0 raw="0"
        arguments[1]: CallExpression[252,262]
          callee: Identifier[252,260] name="argument"
```

## prints {"mode":"beautify"}: code

```
const twice = (value) => value + value;
const alias = twice;
function identity(value) {
  return value;
}
function forward(value) {
  return identity(value);
}
function argument() {
  console.log("argument");
  return 1;
}
console.log(forward(alias).call(0, argument()));
```

## prints {"mode":"minify"}: code

```
const twice=value=>value+value;const alias=twice;function identity(value){return value}function forward(value){return identity(value)}function argument(){console.log("argument");return 1}console.log(forward(alias).call(0,argument()));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(function(value){return value}(value=>value+value).call(0,(console.log("argument"),1)));
```

## prints {"mode":"copy"}: code

```
const twice = value => value + value;
const alias = twice;
function identity(value) {
	return value;
}
function forward(value) {
	return identity(value);
}
function argument() {
	console.log("argument");
	return 1;
}
console.log(forward(alias).call(0, argument()));

```

## prints {"mode":"minify","compress":{"toplevel":true},"module":true,"mangle":false}: code

```
console.log(function(value){return value}(value=>value+value).call(0,(console.log("argument"),1)));
```
