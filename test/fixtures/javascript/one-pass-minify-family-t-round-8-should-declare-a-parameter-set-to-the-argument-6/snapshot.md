## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] function[20,28] ([28,29] name[29,30] )[30,31] {[31,32] return[32,38] this[39,43] .[43,44] name[44,45] +/-[45,46] name[46,47] .[47,48] name[48,49] +/-[49,50] name[50,51] }[51,52] ([52,53] name[53,54] ([54,55] )[55,56] )[56,57] ;[57,58] return[58,64] [[64,65] name[65,66] ,[66,67] name[67,68] ][68,69] }[69,70] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body: FunctionDeclaration[0,70]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="r"
    body: BlockStatement[13,70]
      body[0]: VariableDeclaration[14,58] kind="var"
        declarations: VariableDeclarator[18,57]
          id: Identifier[18,19] name="a"
          init: CallExpression[20,57]
            callee: FunctionExpression[20,52]
              params: Identifier[29,30] name="o"
              body: BlockStatement[31,52]
                body: ReturnStatement[32,51]
                  argument: BinaryExpression[39,51] operator="+"
                    left: BinaryExpression[39,49] operator="+"
                      left: MemberExpression[39,45]
                        object: ThisExpression[39,43]
                        property: Identifier[44,45] name="x"
                      right: MemberExpression[46,49]
                        object: Identifier[46,47] name="o"
                        property: Identifier[48,49] name="y"
                    right: Identifier[50,51] name="o"
            arguments: CallExpression[53,56]
              callee: Identifier[53,54] name="r"
      body[1]: ReturnStatement[58,69]
        argument: ArrayExpression[64,69]
          elements[0]: Identifier[65,66] name="a"
          elements[1]: Identifier[67,68] name="a"
```

## prints {"mode":"beautify"}: code

```
function f(r) {
  var a =
    function (o) {
      return this.x + o.y + o;
    }(r());
  return [a, a];
}
```

## prints {"mode":"minify"}: code

```
function f(r){var a=function(o){return this.x+o.y+o}(r());return[a,a]}
```

## prints {"mode":"copy"}: code

```
function f(r){var a=function(o){return this.x+o.y+o}(r());return[a,a]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(r){var a=function(o){return this.x+o.y+o}(r());return[a,a]}
```
