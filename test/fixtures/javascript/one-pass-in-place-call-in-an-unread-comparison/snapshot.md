## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] )[25,26] {[27,28] name[30,33] .[33,34] name[34,38] ([38,39] string[39,42|40,41]="a" )[42,43] ;[43,44] return[46,52] num[53,54] ;[54,55] }[56,57] num[58,59] ,[59,60] ([61,62] function[62,70] ([71,72] )[72,73] {[74,75] name[77,80] .[80,81] name[81,85] ([85,86] string[86,92|87,91]="iife" )[92,93] ;[93,94] }[95,96] )[96,97] ([97,98] )[98,99] ==/!=/===/!==[100,102] name[103,104] ([104,105] )[105,106] ;[106,107] name[108,115] .[115,116] name[116,119] ([119,120] name[120,123] .[123,124] name[124,128] ([128,129] )[129,130] )[130,131] ;[131,132] end=133
```

## parses: tree

```
Program[0,133] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,57]
    id: Identifier[23,24] name="a"
    body: BlockStatement[27,57]
      body[0]: ExpressionStatement[30,44]
        expression: CallExpression[30,43]
          callee: MemberExpression[30,38]
            object: Identifier[30,33] name="log"
            property: Identifier[34,38] name="push"
          arguments: Literal[39,42] value="a" raw="\"a\""
      body[1]: ReturnStatement[46,55]
        argument: Literal[53,54] value=1 raw="1"
  body[2]: ExpressionStatement[58,107]
    expression: SequenceExpression[58,106]
      expressions[0]: Literal[58,59] value=1 raw="1"
      expressions[1]: BinaryExpression[61,106] operator="=="
        left: CallExpression[61,99]
          callee: FunctionExpression[62,96]
            body: BlockStatement[74,96]
              body: ExpressionStatement[77,94]
                expression: CallExpression[77,93]
                  callee: MemberExpression[77,85]
                    object: Identifier[77,80] name="log"
                    property: Identifier[81,85] name="push"
                  arguments: Literal[86,92] value="iife" raw="\"iife\""
        right: CallExpression[103,106]
          callee: Identifier[103,104] name="a"
  body[3]: ExpressionStatement[108,132]
    expression: CallExpression[108,131]
      callee: MemberExpression[108,119]
        object: Identifier[108,115] name="console"
        property: Identifier[116,119] name="log"
      arguments: CallExpression[120,130]
        callee: MemberExpression[120,128]
          object: Identifier[120,123] name="log"
          property: Identifier[124,128] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function a() {
  log.push("a");
  return 1;
}
1,
function () {
    log.push("iife");
  }() ==
  a();
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function a(){log.push("a");return 1}1,function(){log.push("iife")}()==a();console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function a(){return log.push("a"),1}(function(){log.push("iife")})()==a(),console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function a(){return log.push("a"),1}(function(){log.push("iife")})()==a(),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function a() {
	log.push("a");
	return 1;
}
1, (function () {
	log.push("iife");
})() == a();
console.log(log.join());

```
