## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] const[14,19] name[20,21] =[21,22] string[22,55|23,54]="a long string the printer keeps" ;[55,56] return[56,62] [[62,63] `[63,64] template[64,65] ${[65,67] name[67,68] }[68,69] template[69,69] `[69,70] +/-[70,71] name[71,72] ,[72,73] name[73,74] ,[74,75] name[75,76] ][76,77] }[77,78] end=78
```

## parses: tree

```
Program[0,78] sourceType="module"
  body: FunctionDeclaration[0,78]
    id: Identifier[9,10] name="h"
    params: Identifier[11,12] name="x"
    body: BlockStatement[13,78]
      body[0]: VariableDeclaration[14,56] kind="const"
        declarations: VariableDeclarator[20,55]
          id: Identifier[20,21] name="K"
          init: Literal[22,55] value="a long string the printer keeps" raw="\"a long string the printer keeps\""
      body[1]: ReturnStatement[56,77]
        argument: ArrayExpression[62,77]
          elements[0]: BinaryExpression[63,72] operator="+"
            left: TemplateLiteral[63,70]
              quasis[0]: TemplateElement[64,65] value={"raw":"a","cooked":"a"}
              quasis[1]: TemplateElement[69,69] value={"raw":"","cooked":""} tail
              expressions: Identifier[67,68] name="x"
            right: Identifier[71,72] name="K"
          elements[1]: Identifier[73,74] name="K"
          elements[2]: Identifier[75,76] name="K"
```

## prints {"mode":"beautify"}: code

```
function h(x) {
  const K = "a long string the printer keeps";
  return [`a${x}` + K, K, K];
}
```

## prints {"mode":"minify"}: code

```
function h(x){const K="a long string the printer keeps";return[`a${x}`+K,K,K]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function h(x){let K="a long string the printer keeps";return[`a${x}`+K,K,K]}
```

## prints {"mode":"copy"}: code

```
function h(x){const K="a long string the printer keeps";return[`a${x}`+K,K,K]}
```
