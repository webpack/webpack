## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] {[14,15] name[15,20] name[21,22] =[22,23] function[23,31] ([31,32] name[32,33] )[33,34] {[34,35] return[35,41] name[42,43] .[43,44] name[44,45] +/-[45,46] name[46,47] .[47,48] name[48,49] }[49,50] ([50,51] name[51,52] ([52,53] num[53,54] )[54,55] )[55,56] ;[56,57] name[57,60] ([60,61] name[61,62] ,[62,63] name[63,64] )[64,65] }[65,66] }[66,67] end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body: FunctionDeclaration[0,67]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="r"
    body: BlockStatement[13,67]
      body: BlockStatement[14,66]
        body[0]: VariableDeclaration[15,57] kind="using"
          declarations: VariableDeclarator[21,56]
            id: Identifier[21,22] name="a"
            init: CallExpression[23,56]
              callee: FunctionExpression[23,50]
                params: Identifier[32,33] name="o"
                body: BlockStatement[34,50]
                  body: ReturnStatement[35,49]
                    argument: BinaryExpression[42,49] operator="+"
                      left: MemberExpression[42,45]
                        object: Identifier[42,43] name="o"
                        property: Identifier[44,45] name="x"
                      right: MemberExpression[46,49]
                        object: Identifier[46,47] name="o"
                        property: Identifier[48,49] name="y"
              arguments: CallExpression[51,55]
                callee: Identifier[51,52] name="r"
                arguments: Literal[53,54] value=1 raw="1"
        body[1]: ExpressionStatement[57,65]
          expression: CallExpression[57,65]
            callee: Identifier[57,60] name="use"
            arguments[0]: Identifier[61,62] name="a"
            arguments[1]: Identifier[63,64] name="a"
```

## prints {"mode":"beautify"}: code

```
function f(r) {
  {
    using a =
      function (o) {
        return o.x + o.y;
      }(r(1));
    use(a, a);
  }
}
```

## prints {"mode":"minify"}: code

```
function f(r){{using a=function(o){return o.x+o.y}(r(1));use(a,a)}}
```

## prints {"mode":"copy"}: code

```
function f(r){{using a=function(o){return o.x+o.y}(r(1));use(a,a)}}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(r){{using a=function(o){return o.x+o.y}(r(1));use(a,a)}}
```
