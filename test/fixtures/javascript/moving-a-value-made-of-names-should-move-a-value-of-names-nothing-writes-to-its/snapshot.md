## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] [[19,20] name[20,21] ][21,22] ,[22,23] name[23,24] =[24,25] num[25,26] ;[26,27] return[27,33] [[33,34] name[34,35] ,[35,36] function[36,44] ([44,45] )[45,46] {[46,47] return[47,53] name[54,55] }[55,56] ][56,57] }[57,58] name[58,65] .[65,66] name[66,69] ([69,70] name[70,74] .[74,75] name[75,84] ([84,85] name[85,86] ([86,87] )[87,88] )[88,89] )[89,90] end=90
```

## parses: tree

```
Program[0,90] sourceType="module"
  body[0]: FunctionDeclaration[0,58]
    id: Identifier[9,10] name="h"
    body: BlockStatement[12,58]
      body[0]: VariableDeclaration[13,27] kind="var"
        declarations[0]: VariableDeclarator[17,22]
          id: Identifier[17,18] name="n"
          init: ArrayExpression[19,22]
            elements: Identifier[20,21] name="r"
        declarations[1]: VariableDeclarator[23,26]
          id: Identifier[23,24] name="r"
          init: Literal[25,26] value=4 raw="4"
      body[1]: ReturnStatement[27,57]
        argument: ArrayExpression[33,57]
          elements[0]: Identifier[34,35] name="n"
          elements[1]: FunctionExpression[36,56]
            body: BlockStatement[46,56]
              body: ReturnStatement[47,55]
                argument: Identifier[54,55] name="r"
  body[1]: ExpressionStatement[58,90]
    expression: CallExpression[58,90]
      callee: MemberExpression[58,69]
        object: Identifier[58,65] name="console"
        property: Identifier[66,69] name="log"
      arguments: CallExpression[70,89]
        callee: MemberExpression[70,84]
          object: Identifier[70,74] name="JSON"
          property: Identifier[75,84] name="stringify"
        arguments: CallExpression[85,88]
          callee: Identifier[85,86] name="h"
```

## prints {"mode":"beautify"}: code

```
function h() {
  var n = [r], r = 4;
  return [
    n,
    function () {
      return r;
    }
  ];
}
console.log(JSON.stringify(h()));
```

## prints {"mode":"minify"}: code

```
function h(){var n=[r],r=4;return[n,function(){return r}]}console.log(JSON.stringify(h()));
```

## prints {"mode":"copy"}: code

```
function h(){var n=[r],r=4;return[n,function(){return r}]}console.log(JSON.stringify(h()))
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function h(){var n=[r],r=4;return[n,function(){return r}]}console.log(JSON.stringify(h()));
```
