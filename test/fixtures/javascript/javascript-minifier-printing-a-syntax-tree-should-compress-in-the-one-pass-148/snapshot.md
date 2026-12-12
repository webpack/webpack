## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] var[16,19] name[20,21] =[22,23] function[24,32] ([33,34] )[34,35] {[36,37] return[38,44] name[45,46] .[46,47] name[47,48] }[49,50] ;[50,51] const[52,57] name[58,59] =[60,61] ([62,63] )[63,64] =>[65,67] name[68,79] ;[79,80] return[81,87] [[88,89] name[89,90] ([90,91] )[91,92] ([92,93] )[93,94] ,[94,95] typeof[96,102] name[103,104] ([104,105] )[105,106] ][106,107] }[108,109] end=109
```

## parses: tree

```
Program[0,109] sourceType="module"
  body: FunctionDeclaration[0,109]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="o"
    body: BlockStatement[14,109]
      body[0]: VariableDeclaration[16,51] kind="var"
        declarations: VariableDeclarator[20,50]
          id: Identifier[20,21] name="h"
          init: FunctionExpression[24,50]
            body: BlockStatement[36,50]
              body: ReturnStatement[38,48]
                argument: MemberExpression[45,48]
                  object: Identifier[45,46] name="o"
                  property: Identifier[47,48] name="m"
      body[1]: VariableDeclaration[52,80] kind="const"
        declarations: VariableDeclarator[58,79]
          id: Identifier[58,59] name="k"
          init: ArrowFunctionExpression[62,79] expression
            body: Identifier[68,79] name="undeclaredY"
      body[2]: ReturnStatement[81,107]
        argument: ArrayExpression[88,107]
          elements[0]: CallExpression[89,94]
            callee: CallExpression[89,92]
              callee: Identifier[89,90] name="h"
          elements[1]: UnaryExpression[96,106] prefix operator="typeof"
            argument: CallExpression[103,106]
              callee: Identifier[103,104] name="k"
```

## prints {"mode":"beautify"}: code

```
function f(o) {
  var h =
    function() {
      return o.m;
    };
  const k = () => undeclaredY;
  return [h()(), typeof k()];
}
```

## prints {"mode":"minify"}: code

```
function f(o){var h=function(){return o.m};const k=()=>undeclaredY;return[h()(),typeof k()]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n){return[(0,n.m)(),typeof(0,undeclaredY)]}
```

## prints {"mode":"copy"}: code

```
function f(o) { var h = function () { return o.m }; const k = () => undeclaredY; return [h()(), typeof k()] }
```
