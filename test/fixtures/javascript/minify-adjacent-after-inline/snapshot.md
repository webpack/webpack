## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,25] )[25,26] {[27,28] return[29,35] name[36,45] ?[46,47] null[48,52] :[53,54] num[55,56] ;[56,57] }[58,59] name[60,67] .[67,68] name[68,71] ([71,72] name[72,78] ([78,79] true[79,83] )[83,84] ==/!=/===/!==[85,88] null[89,93] )[93,94] ;[94,95] name[96,103] .[103,104] name[104,107] ([107,108] name[108,114] ([114,115] false[115,120] )[120,121] )[121,122] ;[122,123] end=124
```

## parses: tree

```
Program[0,124] sourceType="module"
  body[0]: FunctionDeclaration[0,59]
    id: Identifier[9,15] name="choose"
    params: Identifier[16,25] name="condition"
    body: BlockStatement[27,59]
      body: ReturnStatement[29,57]
        argument: ConditionalExpression[36,56]
          test: Identifier[36,45] name="condition"
          consequent: Literal[48,52] raw="null"
          alternate: Literal[55,56] value=7 raw="7"
  body[1]: ExpressionStatement[60,95]
    expression: CallExpression[60,94]
      callee: MemberExpression[60,71]
        object: Identifier[60,67] name="console"
        property: Identifier[68,71] name="log"
      arguments: BinaryExpression[72,93] operator="==="
        left: CallExpression[72,84]
          callee: Identifier[72,78] name="choose"
          arguments: Literal[79,83] value=true raw="true"
        right: Literal[89,93] raw="null"
  body[2]: ExpressionStatement[96,123]
    expression: CallExpression[96,122]
      callee: MemberExpression[96,107]
        object: Identifier[96,103] name="console"
        property: Identifier[104,107] name="log"
      arguments: CallExpression[108,121]
        callee: Identifier[108,114] name="choose"
        arguments: Literal[115,120] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
function choose(condition) {
  return condition ? null : 7;
}
console.log(choose(true) === null);
console.log(choose(false));
```

## prints {"mode":"minify"}: code

```
function choose(condition){return condition?null:7}console.log(choose(true)===null);console.log(choose(false));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function choose(o){return o?null:7}console.log(choose(!0)===null),console.log(choose(!1));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function choose(condition){return condition?null:7}console.log(choose(!0)===null),console.log(choose(!1));
```

## prints {"mode":"copy"}: code

```
function choose(condition) { return condition ? null : 7; }
console.log(choose(true) === null);
console.log(choose(false));

```
