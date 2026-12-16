## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] `[12,13] template[13,19] `[19,20] ,[20,21] string[22,30|23,29]="You'll" )[30,31] ;[31,32] function[33,41] name[42,45] ([45,46] name[46,51] )[51,52] {[53,54] return[56,62] name[63,68] .[68,69] name[69,72] [[72,73] num[73,74] ][74,75] ;[75,76] }[77,78] name[79,86] .[86,87] name[87,90] ([90,91] name[91,94] `[94,95] template[95,101] `[101,102] )[102,103] ;[103,104] end=105
```

## parses: tree

```
Program[0,105] sourceType="module"
  body[0]: ExpressionStatement[0,32]
    expression: CallExpression[0,31]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: TemplateLiteral[12,20]
        quasis: TemplateElement[13,19] value={"raw":"You'll","cooked":"You'll"} tail
      arguments[1]: Literal[22,30] value="You'll" raw="\"You'll\""
  body[1]: FunctionDeclaration[33,78]
    id: Identifier[42,45] name="tag"
    params: Identifier[46,51] name="parts"
    body: BlockStatement[53,78]
      body: ReturnStatement[56,76]
        argument: MemberExpression[63,75] computed
          object: MemberExpression[63,72]
            object: Identifier[63,68] name="parts"
            property: Identifier[69,72] name="raw"
          property: Literal[73,74] value=0 raw="0"
  body[2]: ExpressionStatement[79,104]
    expression: CallExpression[79,103]
      callee: MemberExpression[79,90]
        object: Identifier[79,86] name="console"
        property: Identifier[87,90] name="log"
      arguments: TaggedTemplateExpression[91,102]
        tag: Identifier[91,94] name="tag"
        quasi: TemplateLiteral[94,102]
          quasis: TemplateElement[95,101] value={"raw":"You'll","cooked":"You'll"} tail
```

## prints {"mode":"beautify"}: code

```
console.log(`You'll`, "You'll");
function tag(parts) {
  return parts.raw[0];
}
console.log(tag`You'll`);
```

## prints {"mode":"minify"}: code

```
console.log(`You'll`,"You'll");function tag(parts){return parts.raw[0]}console.log(tag`You'll`);
```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":false}: code

```
console.log("You'll","You'll");function tag(parts){return parts.raw[0]}console.log(tag`You'll`);
```

## prints {"mode":"minify","ecma":2015,"compress":{},"mangle":false}: code

```
console.log(`You'll`,`You'll`);function tag(parts){return parts.raw[0]}console.log(tag`You'll`);
```

## prints {"mode":"copy"}: code

```
console.log(`You'll`, "You'll");
function tag(parts) {
	return parts.raw[0];
}
console.log(tag`You'll`);

```
