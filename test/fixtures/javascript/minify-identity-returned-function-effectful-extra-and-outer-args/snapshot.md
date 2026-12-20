## tokenizes: tokens

```
const[0,5] name[6,8] =[8,9] name[9,10] =>[10,12] name[12,13] ;[13,14] function[14,22] name[23,27] ([27,28] name[28,29] )[29,30] {[30,31] name[31,38] .[38,39] name[39,42] ([42,43] string[43,49|44,48]="tick" ,[49,50] name[50,51] )[51,52] ;[52,53] return[53,59] name[60,61] }[61,62] name[62,69] .[69,70] name[70,73] ([73,74] name[74,76] ([76,77] name[77,78] =>[78,80] name[80,81] +/-[81,82] num[82,83] ,[83,84] name[84,88] ([88,89] string[89,96|90,95]="extra" )[96,97] )[97,98] ([98,99] name[99,103] ([103,104] num[104,105] )[105,106] )[106,107] )[107,108] ;[108,109] end=110
```

## parses: tree

```
Program[0,110] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="const"
    declarations: VariableDeclarator[6,13]
      id: Identifier[6,8] name="id"
      init: ArrowFunctionExpression[9,13] expression
        params: Identifier[9,10] name="x"
        body: Identifier[12,13] name="x"
  body[1]: FunctionDeclaration[14,62]
    id: Identifier[23,27] name="tick"
    params: Identifier[28,29] name="x"
    body: BlockStatement[30,62]
      body[0]: ExpressionStatement[31,53]
        expression: CallExpression[31,52]
          callee: MemberExpression[31,42]
            object: Identifier[31,38] name="console"
            property: Identifier[39,42] name="log"
          arguments[0]: Literal[43,49] value="tick" raw="\"tick\""
          arguments[1]: Identifier[50,51] name="x"
      body[1]: ReturnStatement[53,61]
        argument: Identifier[60,61] name="x"
  body[2]: ExpressionStatement[62,109]
    expression: CallExpression[62,108]
      callee: MemberExpression[62,73]
        object: Identifier[62,69] name="console"
        property: Identifier[70,73] name="log"
      arguments: CallExpression[74,107]
        callee: CallExpression[74,98]
          callee: Identifier[74,76] name="id"
          arguments[0]: ArrowFunctionExpression[77,83] expression
            params: Identifier[77,78] name="x"
            body: BinaryExpression[80,83] operator="+"
              left: Identifier[80,81] name="x"
              right: Literal[82,83] value=1 raw="1"
          arguments[1]: CallExpression[84,97]
            callee: Identifier[84,88] name="tick"
            arguments: Literal[89,96] value="extra" raw="\"extra\""
        arguments: CallExpression[99,106]
          callee: Identifier[99,103] name="tick"
          arguments: Literal[104,105] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
const id = (x) => x;
function tick(x) {
  console.log("tick", x);
  return x;
}
console.log(id((x) => x + 1, tick("extra"))(tick(1)));
```

## prints {"mode":"minify"}: code

```
const id=x=>x;function tick(x){console.log("tick",x);return x}console.log(id(x=>x+1,tick("extra"))(tick(1)));
```

## prints {"compress":{"defaults":false,"evaluate":true,"inline":true,"reduce_vars":true,"side_effects":true,"unused":true,"toplevel":true},"mangle":false,"module":false,"mode":"minify","ecma":2020}: code

```
function tick(x){console.log(`tick`,x);return x}console.log((x=>x)(x=>x+1,tick(`extra`))(tick(1)));
```

## prints {"mode":"copy"}: code

```
const id=x=>x;function tick(x){console.log("tick",x);return x}console.log(id(x=>x+1,tick("extra"))(tick(1)));

```
