## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,23] )[23,24] {[25,26] return[28,34] name[35,40] ;[40,41] }[42,43] name[44,47] name[48,53] =[54,55] num[56,57] ;[57,58] function[59,67] name[68,74] ([74,75] )[75,76] {[77,78] name[80,85] _=[86,88] num[89,90] ;[90,91] }[92,93] name[94,102] ([102,103] name[103,109] )[109,110] ([110,111] )[111,112] ;[112,113] name[114,121] .[121,122] name[122,125] ([125,126] name[126,131] )[131,132] ;[132,133] end=134
```

## parses: tree

```
Program[0,134] sourceType="module"
  body[0]: FunctionDeclaration[0,43]
    id: Identifier[9,17] name="identity"
    params: Identifier[18,23] name="value"
    body: BlockStatement[25,43]
      body: ReturnStatement[28,41]
        argument: Identifier[35,40] name="value"
  body[1]: VariableDeclaration[44,58] kind="let"
    declarations: VariableDeclarator[48,57]
      id: Identifier[48,53] name="count"
      init: Literal[56,57] value=0 raw="0"
  body[2]: FunctionDeclaration[59,93]
    id: Identifier[68,74] name="invoke"
    body: BlockStatement[77,93]
      body: ExpressionStatement[80,91]
        expression: AssignmentExpression[80,90] operator="+="
          left: Identifier[80,85] name="count"
          right: Literal[89,90] value=1 raw="1"
  body[3]: ExpressionStatement[94,113]
    expression: CallExpression[94,112]
      callee: CallExpression[94,110]
        callee: Identifier[94,102] name="identity"
        arguments: Identifier[103,109] name="invoke"
  body[4]: ExpressionStatement[114,133]
    expression: CallExpression[114,132]
      callee: MemberExpression[114,125]
        object: Identifier[114,121] name="console"
        property: Identifier[122,125] name="log"
      arguments: Identifier[126,131] name="count"
```

## prints {"mode":"beautify"}: code

```
function identity(value) {
  return value;
}
let count = 0;
function invoke() {
  count += 1;
}
identity(invoke)();
console.log(count);
```

## prints {"mode":"minify"}: code

```
function identity(value){return value}let count=0;function invoke(){count+=1}identity(invoke)();console.log(count);
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
let count=0;(function(){count+=1})();console.log(count);
```

## prints {"mode":"copy"}: code

```
function identity(value) {
	return value;
}
let count = 0;
function invoke() {
	count += 1;
}
identity(invoke)();
console.log(count);

```
