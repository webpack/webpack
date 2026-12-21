## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] var[18,21] {[21,22] name[22,24] =[24,25] name[25,29] }[29,30] =[30,31] name[31,32] ;[32,33] name[33,34] ([34,35] name[35,37] )[37,38] ;[38,39] var[39,42] name[43,44] =[44,45] num[45,46] ;[46,47] function[47,55] name[56,60] ([60,61] )[61,62] {[62,63] return[63,69] name[70,71] }[71,72] return[72,78] name[79,83] ([83,84] )[84,85] }[85,86] name[86,93] .[93,94] name[94,97] ([97,98] name[98,101] ([101,102] {[102,103] }[103,104] ,[104,105] function[105,113] ([113,114] name[114,115] )[115,116] {[116,117] name[117,124] .[124,125] name[125,128] ([128,129] name[129,130] ([130,131] )[131,132] )[132,133] }[133,134] )[134,135] )[135,136] ;[136,137] end=137
```

## parses: tree

```
Program[0,137] sourceType="module"
  body[0]: FunctionDeclaration[0,86]
    id: Identifier[9,12] name="run"
    params[0]: Identifier[13,14] name="o"
    params[1]: Identifier[15,16] name="c"
    body: BlockStatement[17,86]
      body[0]: VariableDeclaration[18,33] kind="var"
        declarations: VariableDeclarator[21,32]
          id: ObjectPattern[21,30]
            properties: Property[22,29] shorthand kind="init"
              key: Identifier[22,24] name="cb"
              value: AssignmentPattern[22,29]
                left: Identifier[22,24] name="cb"
                right: Identifier[25,29] name="read"
          init: Identifier[31,32] name="o"
      body[1]: ExpressionStatement[33,39]
        expression: CallExpression[33,38]
          callee: Identifier[33,34] name="c"
          arguments: Identifier[35,37] name="cb"
      body[2]: VariableDeclaration[39,47] kind="var"
        declarations: VariableDeclarator[43,46]
          id: Identifier[43,44] name="v"
          init: Literal[45,46] value=1 raw="1"
      body[3]: FunctionDeclaration[47,72]
        id: Identifier[56,60] name="read"
        body: BlockStatement[62,72]
          body: ReturnStatement[63,71]
            argument: Identifier[70,71] name="v"
      body[4]: ReturnStatement[72,85]
        argument: CallExpression[79,85]
          callee: Identifier[79,83] name="read"
  body[1]: ExpressionStatement[86,137]
    expression: CallExpression[86,136]
      callee: MemberExpression[86,97]
        object: Identifier[86,93] name="console"
        property: Identifier[94,97] name="log"
      arguments: CallExpression[98,135]
        callee: Identifier[98,101] name="run"
        arguments[0]: ObjectExpression[102,104]
        arguments[1]: FunctionExpression[105,134]
          params: Identifier[114,115] name="f"
          body: BlockStatement[116,134]
            body: ExpressionStatement[117,133]
              expression: CallExpression[117,133]
                callee: MemberExpression[117,128]
                  object: Identifier[117,124] name="console"
                  property: Identifier[125,128] name="log"
                arguments: CallExpression[129,132]
                  callee: Identifier[129,130] name="f"
```

## prints {"mode":"beautify"}: code

```
function run(o, c) {
  var { cb = read } = o;
  c(cb);
  var v = 1;
  function read() {
    return v;
  }
  return read();
}
console.log(
  run({}, function (f) {
    console.log(f());
  })
);
```

## prints {"mode":"minify"}: code

```
function run(o,c){var{cb=read}=o;c(cb);var v=1;function read(){return v}return read()}console.log(run({},function(f){console.log(f())}));
```

## prints {"mode":"copy"}: code

```
function run(o,c){var{cb=read}=o;c(cb);var v=1;function read(){return v}return read()}console.log(run({},function(f){console.log(f())}));
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
function run(o,c){var{cb=read}=o;c(cb);var v=1;function read(){return v}return read()}console.log(run({},function(f){console.log(f())}));
```
