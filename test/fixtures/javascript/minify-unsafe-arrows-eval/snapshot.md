## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] function[6,14] ([14,15] name[15,16] )[16,17] {[17,18] return[18,24] name[25,29] ([29,30] string[30,44|31,43]="arguments[0]" )[44,45] }[45,46] ;[46,47] name[47,54] .[54,55] name[55,58] ([58,59] name[59,60] ([60,61] num[61,62] )[62,63] )[63,64] end=65
```

## parses: tree

```
Program[0,65] sourceType="module"
  body[0]: VariableDeclaration[0,47] kind="var"
    declarations: VariableDeclarator[4,46]
      id: Identifier[4,5] name="f"
      init: FunctionExpression[6,46]
        params: Identifier[15,16] name="x"
        body: BlockStatement[17,46]
          body: ReturnStatement[18,45]
            argument: CallExpression[25,45]
              callee: Identifier[25,29] name="eval"
              arguments: Literal[30,44] value="arguments[0]" raw="\"arguments[0]\""
  body[1]: ExpressionStatement[47,64]
    expression: CallExpression[47,64]
      callee: MemberExpression[47,58]
        object: Identifier[47,54] name="console"
        property: Identifier[55,58] name="log"
      arguments: CallExpression[59,63]
        callee: Identifier[59,60] name="f"
        arguments: Literal[61,62] value=7 raw="7"
```

## prints {"mode":"beautify"}: code

```
var f =
  function(x) {
    return eval("arguments[0]");
  };
console.log(f(7));
```

## prints {"mode":"minify"}: code

```
var f=function(x){return eval("arguments[0]")};console.log(f(7));
```

## prints {"mode":"minify","module":false,"ecma":2020,"mangle":false,"compress":{"defaults":false,"unsafe_arrows":true}}: code

```
var f=function(x){return eval(`arguments[0]`)};console.log(f(7));
```

## prints {"mode":"copy"}: code

```
var f=function(x){return eval("arguments[0]")};console.log(f(7))

```
