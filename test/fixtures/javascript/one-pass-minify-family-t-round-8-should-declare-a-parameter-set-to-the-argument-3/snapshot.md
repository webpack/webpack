## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] function[20,28] ([28,29] name[29,30] )[30,31] {[31,32] return[32,38] name[39,40] .[40,41] name[41,42] +/-[42,43] name[43,44] .[44,45] name[45,46] }[46,47] ([47,48] name[48,49] ([49,50] num[50,51] )[51,52] )[52,53] ;[53,54] return[54,60] [[60,61] name[61,62] ,[62,63] name[63,64] ][64,65] }[65,66] end=66
```

## parses: tree

```
Program[0,66] sourceType="module"
  body: FunctionDeclaration[0,66]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="r"
    body: BlockStatement[13,66]
      body[0]: VariableDeclaration[14,54] kind="var"
        declarations: VariableDeclarator[18,53]
          id: Identifier[18,19] name="a"
          init: CallExpression[20,53]
            callee: FunctionExpression[20,47]
              params: Identifier[29,30] name="o"
              body: BlockStatement[31,47]
                body: ReturnStatement[32,46]
                  argument: BinaryExpression[39,46] operator="+"
                    left: MemberExpression[39,42]
                      object: Identifier[39,40] name="o"
                      property: Identifier[41,42] name="x"
                    right: MemberExpression[43,46]
                      object: Identifier[43,44] name="o"
                      property: Identifier[45,46] name="y"
            arguments: CallExpression[48,52]
              callee: Identifier[48,49] name="r"
              arguments: Literal[50,51] value=1 raw="1"
      body[1]: ReturnStatement[54,65]
        argument: ArrayExpression[60,65]
          elements[0]: Identifier[61,62] name="a"
          elements[1]: Identifier[63,64] name="a"
```

## prints {"mode":"beautify"}: code

```
function f(r) {
  var a =
    function (o) {
      return o.x + o.y;
    }(r(1));
  return [a, a];
}
```

## prints {"mode":"minify"}: code

```
function f(r){var a=function(o){return o.x+o.y}(r(1));return[a,a]}
```

## prints {"mode":"copy"}: code

```
function f(r){var a=function(o){return o.x+o.y}(r(1));return[a,a]}
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function f(r){var n=function(r){return r.x+r.y}(r(1));return[n,n]}
```
