## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] function[13,21] name[22,23] ([23,24] name[24,25] )[25,26] {[26,27] return[27,33] name[34,35] [[35,36] num[36,37] ][37,38] }[38,39] return[39,45] name[46,47] `[47,48] template[48,49] `[49,50] }[50,51] name[51,58] .[58,59] name[59,62] ([62,63] name[63,64] ([64,65] )[65,66] )[66,67] end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body[0]: FunctionDeclaration[0,51]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,51]
      body[0]: FunctionDeclaration[13,39]
        id: Identifier[22,23] name="g"
        params: Identifier[24,25] name="s"
        body: BlockStatement[26,39]
          body: ReturnStatement[27,38]
            argument: MemberExpression[34,38] computed
              object: Identifier[34,35] name="s"
              property: Literal[36,37] value=0 raw="0"
      body[1]: ReturnStatement[39,50]
        argument: TaggedTemplateExpression[46,50]
          tag: Identifier[46,47] name="g"
          quasi: TemplateLiteral[47,50]
            quasis: TemplateElement[48,49] value={"raw":"x","cooked":"x"} tail
  body[1]: ExpressionStatement[51,67]
    expression: CallExpression[51,67]
      callee: MemberExpression[51,62]
        object: Identifier[51,58] name="console"
        property: Identifier[59,62] name="log"
      arguments: CallExpression[63,66]
        callee: Identifier[63,64] name="f"
```

## prints {"mode":"beautify"}: code

```
function f() {
  function g(s) {
    return s[0];
  }
  return g`x`;
}
console.log(f());
```

## prints {"mode":"minify"}: code

```
function f(){function g(s){return s[0]}return g`x`}console.log(f());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function f(){return(function(n){return n[0]})`x`}console.log(f());
```

## prints {"mode":"copy"}: code

```
function f(){function g(s){return s[0]}return g`x`}console.log(f())
```
