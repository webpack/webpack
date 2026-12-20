## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] function[19,27] ([27,28] )[28,29] {[29,30] name[30,33] name[34,35] =[35,36] num[36,37] ;[37,38] name[38,39] =[39,40] name[40,41] .[41,42] name[42,46] ([46,47] num[47,48] )[48,49] ;[49,50] return[50,56] name[57,58] }[58,59] ([59,60] )[60,61] ;[61,62] return[62,68] [[68,69] name[69,70] ,[70,71] name[71,72] ][72,73] }[73,74] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body: FunctionDeclaration[0,74]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,74]
      body[0]: VariableDeclaration[13,62] kind="var"
        declarations: VariableDeclarator[17,61]
          id: Identifier[17,18] name="r"
          init: CallExpression[19,61]
            callee: FunctionExpression[19,59]
              body: BlockStatement[29,59]
                body[0]: VariableDeclaration[30,38] kind="let"
                  declarations: VariableDeclarator[34,37]
                    id: Identifier[34,35] name="v"
                    init: Literal[36,37] value=0 raw="0"
                body[1]: ExpressionStatement[38,50]
                  expression: AssignmentExpression[38,49] operator="="
                    left: Identifier[38,39] name="v"
                    right: CallExpression[40,49]
                      callee: MemberExpression[40,46]
                        object: Identifier[40,41] name="c"
                        property: Identifier[42,46] name="push"
                      arguments: Literal[47,48] value=3 raw="3"
                body[2]: ReturnStatement[50,58]
                  argument: Identifier[57,58] name="v"
      body[1]: ReturnStatement[62,73]
        argument: ArrayExpression[68,73]
          elements[0]: Identifier[69,70] name="r"
          elements[1]: Identifier[71,72] name="r"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var r =
    function () {
      let v = 0;
      v = c.push(3);
      return v;
    }();
  return [r, r];
}
```

## prints {"mode":"minify"}: code

```
function f(){var r=function(){let v=0;v=c.push(3);return v}();return[r,r]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){var r=c.push(3);return[r,r]}
```

## prints {"mode":"copy"}: code

```
function f(){var r=function(){let v=0;v=c.push(3);return v}();return[r,r]}
```
