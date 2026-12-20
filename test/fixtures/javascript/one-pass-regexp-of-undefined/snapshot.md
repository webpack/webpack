## tokenizes: tokens

```
comment[0,68|2,68|0,2]// comment[69,107|71,107|69,71]// var[108,111] name[112,117] =[118,119] new[120,123] name[124,130] ([130,131] name[131,140] )[140,141] ;[141,142] var[143,146] name[147,154] =[155,156] new[157,160] name[161,167] ([167,168] name[168,177] ,[177,178] string[179,182|180,181]="g" )[182,183] ;[183,184] comment[185,254|187,254|185,187]// function[255,263] name[264,268] ([268,269] name[269,276] )[276,277] {[278,279] return[281,287] new[288,291] name[292,298] ([298,299] name[299,306] )[306,307] ;[307,308] }[309,310] var[311,314] name[315,322] =[323,324] regexp[325,328|326,327]=/a/ ;[328,329] name[330,337] .[337,338] name[338,341] ([341,342] name[342,348] ([348,349] name[349,354] )[354,355] ,[355,356] name[357,363] ([363,364] name[364,371] )[371,372] ,[372,373] name[374,378] ([378,379] name[379,386] )[386,387] ==/!=/===/!==[388,391] name[392,399] )[399,400] ;[400,401] end=402
```

## parses: tree

```
Program[0,402] sourceType="module"
  body[0]: VariableDeclaration[108,142] kind="var"
    declarations: VariableDeclarator[112,141]
      id: Identifier[112,117] name="empty"
      init: NewExpression[120,141]
        callee: Identifier[124,130] name="RegExp"
        arguments: Identifier[131,140] name="undefined"
  body[1]: VariableDeclaration[143,184] kind="var"
    declarations: VariableDeclarator[147,183]
      id: Identifier[147,154] name="flagged"
      init: NewExpression[157,183]
        callee: Identifier[161,167] name="RegExp"
        arguments[0]: Identifier[168,177] name="undefined"
        arguments[1]: Literal[179,182] value="g" raw="\"g\""
  body[2]: FunctionDeclaration[255,310]
    id: Identifier[264,268] name="wrap"
    params: Identifier[269,276] name="pattern"
    body: BlockStatement[278,310]
      body: ReturnStatement[281,308]
        argument: NewExpression[288,307]
          callee: Identifier[292,298] name="RegExp"
          arguments: Identifier[299,306] name="pattern"
  body[3]: VariableDeclaration[311,329] kind="var"
    declarations: VariableDeclarator[315,328]
      id: Identifier[315,322] name="literal"
      init: Literal[325,328] raw="/a/"
  body[4]: ExpressionStatement[330,401]
    expression: CallExpression[330,400]
      callee: MemberExpression[330,341]
        object: Identifier[330,337] name="console"
        property: Identifier[338,341] name="log"
      arguments[0]: CallExpression[342,355]
        callee: Identifier[342,348] name="String"
        arguments: Identifier[349,354] name="empty"
      arguments[1]: CallExpression[357,372]
        callee: Identifier[357,363] name="String"
        arguments: Identifier[364,371] name="flagged"
      arguments[2]: BinaryExpression[374,399] operator="==="
        left: CallExpression[374,387]
          callee: Identifier[374,378] name="wrap"
          arguments: Identifier[379,386] name="literal"
        right: Identifier[392,399] name="literal"
```

## prints {"mode":"beautify"}: code

```
var empty = new RegExp(undefined);
var flagged = new RegExp(undefined, "g");
function wrap(pattern) {
  return new RegExp(pattern);
}
var literal = /a/;
console.log(String(empty), String(flagged), wrap(literal) === literal);
```

## prints {"mode":"minify"}: code

```
var empty=new RegExp(undefined);var flagged=new RegExp(undefined,"g");function wrap(pattern){return new RegExp(pattern)}var literal=/a/;console.log(String(empty),String(flagged),wrap(literal)===literal);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var empty=RegExp(void 0),flagged=RegExp(void 0,"g");function wrap(pattern){return new RegExp(pattern)}var literal=/a/;console.log(String(empty),String(flagged),wrap(literal)===literal);
```

## prints {"mode":"minify","compress":{}}: code

```
var empty=RegExp(void 0),flagged=RegExp(void 0,"g");function wrap(e){return new RegExp(e)}var literal=/a/;console.log(String(empty),String(flagged),wrap(literal)===literal);
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false}: code

```
var empty=RegExp(void 0),flagged=RegExp(void 0,"g");function wrap(pattern){return new RegExp(pattern)}var literal=/a/;console.log(String(empty),String(flagged),wrap(literal)===literal);
```

## prints {"mode":"copy"}: code

```
// `undefined` is no regular expression, so `RegExp` makes a new one
// called alike with or without `new`.
var empty = new RegExp(undefined);
var flagged = new RegExp(undefined, "g");
// A pattern not known keeps `new`, as `RegExp(r)` may hand `r` back.
function wrap(pattern) {
	return new RegExp(pattern);
}
var literal = /a/;
console.log(String(empty), String(flagged), wrap(literal) === literal);

```
