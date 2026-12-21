## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,20] )[20,21] {[22,23] var[25,28] name[29,34] =[35,36] ([37,38] name[38,45] .[45,46] name[46,49] ([49,50] string[50,58|51,57]="prefix" )[58,59] ,[59,60] num[61,62] )[62,63] ;[63,64] return[66,72] name[73,79] [[79,80] name[80,85] ||[86,88] name[89,96] ([96,97] )[97,98] ][98,99] ;[99,100] }[101,102] name[103,110] .[110,111] name[111,114] ([114,115] name[115,119] ([119,120] {[120,121] num[122,123] :[123,124] string[125,132|126,131]="seven" }[133,134] )[134,135] )[135,136] ;[136,137] end=138
```

## parses: tree

```
Program[0,138] sourceType="module"
  body[0]: FunctionDeclaration[0,102]
    id: Identifier[9,13] name="keep"
    params: Identifier[14,20] name="object"
    body: BlockStatement[22,102]
      body[0]: VariableDeclaration[25,64] kind="var"
        declarations: VariableDeclarator[29,63]
          id: Identifier[29,34] name="value"
          init: SequenceExpression[38,62]
            expressions[0]: CallExpression[38,59]
              callee: MemberExpression[38,49]
                object: Identifier[38,45] name="console"
                property: Identifier[46,49] name="log"
              arguments: Literal[50,58] value="prefix" raw="\"prefix\""
            expressions[1]: Literal[61,62] value=7 raw="7"
      body[1]: ReturnStatement[66,100]
        argument: MemberExpression[73,99] computed
          object: Identifier[73,79] name="object"
          property: LogicalExpression[80,98] operator="||"
            left: Identifier[80,85] name="value"
            right: CallExpression[89,98]
              callee: Identifier[89,96] name="missing"
  body[1]: ExpressionStatement[103,137]
    expression: CallExpression[103,136]
      callee: MemberExpression[103,114]
        object: Identifier[103,110] name="console"
        property: Identifier[111,114] name="log"
      arguments: CallExpression[115,135]
        callee: Identifier[115,119] name="keep"
        arguments: ObjectExpression[120,134]
          properties: Property[122,132] kind="init"
            key: Literal[122,123] value=7 raw="7"
            value: Literal[125,132] value="seven" raw="\"seven\""
```

## prints {"mode":"beautify"}: code

```
function keep(object) {
  var value = (console.log("prefix"), 7);
  return object[value || missing()];
}
console.log(keep({ 7: "seven" }));
```

## prints {"mode":"minify"}: code

```
function keep(object){var value=(console.log("prefix"),7);return object[value||missing()]}console.log(keep({7:"seven"}));
```

## prints {"mode":"minify","sourceType":"script","compress":{"unsafe":false,"pure_getters":false},"mangle":false}: code

```
function keep(object){return object[console.log("prefix"),7]}console.log(keep({7:"seven"}));
```

## prints {"mode":"minify","sourceType":"script","compress":{"unsafe":false,"pure_getters":false},"mangle":true}: code

```
function keep(e){return e[console.log("prefix"),7]}console.log(keep({7:"seven"}));
```

## prints {"mode":"minify","sourceType":"module","compress":{"unsafe":false,"pure_getters":false},"mangle":false}: code

```
console.log({7:"seven"}[console.log("prefix"),7]);
```

## prints {"mode":"minify","sourceType":"module","compress":{"unsafe":false,"pure_getters":false},"mangle":true}: code

```
console.log({7:"seven"}[console.log("prefix"),7]);
```

## prints {"mode":"copy"}: code

```
function keep(object) {
	var value = (console.log("prefix"), 7);
	return object[value || missing()];
}
console.log(keep({ 7: "seven" }));

```
