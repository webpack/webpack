## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] return[13,19] null[20,24] }[24,25] function[25,33] name[34,35] ([35,36] )[36,37] {[37,38] return[38,44] regexp[44,47|45,46]=/a/ }[47,48] name[48,49] =[49,50] name[50,51] ([51,52] )[52,53] .[53,54] name[54,62] ;[62,63] name[63,64] =[64,65] name[65,66] ([66,67] )[67,68] .[68,69] name[69,75] ;[75,76] function[76,84] name[85,86] ([86,87] name[87,88] )[88,89] {[89,90] var[90,93] name[94,95] =[95,96] name[96,97] ([97,98] name[98,99] )[99,100] ;[100,101] var[101,104] name[105,106] =[106,107] {[107,108] name[108,109] :[109,110] name[110,111] ,[111,112] name[112,113] :[113,114] name[114,115] }[115,116] ;[116,117] return[117,123] name[124,125] }[125,126] name[126,127] ([127,128] ([128,129] )[129,130] =>[130,132] {[132,133] if[133,135] ([135,136] !/~[136,137] num[137,138] )[138,139] return[139,145] ;[145,146] else[146,150] if[151,153] ([153,154] !/~[154,155] num[155,156] )[156,157] {[157,158] return[158,164] }[164,165] else[165,169] {[169,170] }[170,171] name[171,172] ([172,173] )[173,174] }[174,175] )[175,176] end=176
```

## parses: tree

```
Program[0,176] sourceType="module"
  body[0]: FunctionDeclaration[0,25]
    id: Identifier[9,10] name="r"
    body: BlockStatement[12,25]
      body: ReturnStatement[13,24]
        argument: Literal[20,24] raw="null"
  body[1]: FunctionDeclaration[25,48]
    id: Identifier[34,35] name="q"
    body: BlockStatement[37,48]
      body: ReturnStatement[38,47]
        argument: Literal[44,47] raw="/a/"
  body[2]: ExpressionStatement[48,63]
    expression: AssignmentExpression[48,62] operator="="
      left: Identifier[48,49] name="x"
      right: MemberExpression[50,62]
        object: CallExpression[50,53]
          callee: Identifier[50,51] name="r"
        property: Identifier[54,62] name="filepath"
  body[3]: ExpressionStatement[63,76]
    expression: AssignmentExpression[63,75] operator="="
      left: Identifier[63,64] name="y"
      right: MemberExpression[65,75]
        object: CallExpression[65,68]
          callee: Identifier[65,66] name="q"
        property: Identifier[69,75] name="source"
  body[4]: FunctionDeclaration[76,126]
    id: Identifier[85,86] name="f"
    params: Identifier[87,88] name="a"
    body: BlockStatement[89,126]
      body[0]: VariableDeclaration[90,101] kind="var"
        declarations: VariableDeclarator[94,100]
          id: Identifier[94,95] name="b"
          init: CallExpression[96,100]
            callee: Identifier[96,97] name="g"
            arguments: Identifier[98,99] name="a"
      body[1]: VariableDeclaration[101,117] kind="var"
        declarations: VariableDeclarator[105,116]
          id: Identifier[105,106] name="n"
          init: ObjectExpression[107,116]
            properties[0]: Property[108,111] kind="init"
              key: Identifier[108,109] name="a"
              value: Identifier[110,111] name="a"
            properties[1]: Property[112,115] kind="init"
              key: Identifier[112,113] name="b"
              value: Identifier[114,115] name="b"
      body[2]: ReturnStatement[117,125]
        argument: Identifier[124,125] name="n"
  body[5]: ExpressionStatement[126,176]
    expression: CallExpression[126,176]
      callee: Identifier[126,127] name="f"
      arguments: ArrowFunctionExpression[128,175]
        body: BlockStatement[132,175]
          body[0]: IfStatement[133,171]
            test: UnaryExpression[136,138] prefix operator="!"
              argument: Literal[137,138] value=1 raw="1"
            consequent: ReturnStatement[139,146]
            alternate: IfStatement[151,171]
              test: UnaryExpression[154,156] prefix operator="!"
                argument: Literal[155,156] value=1 raw="1"
              consequent: BlockStatement[157,165]
                body: ReturnStatement[158,164]
              alternate: BlockStatement[169,171]
          body[1]: ExpressionStatement[171,174]
            expression: CallExpression[171,174]
              callee: Identifier[171,172] name="g"
```

## prints {"mode":"beautify"}: code

```
function r() {
  return null;
}
function q() {
  return /a/;
}
x = r().filepath;
y = q().source;
function f(a) {
  var b = g(a);
  var n = { a: a, b: b };
  return n;
}
f(
  () => {
    if (!1) return; else if (!1) {
      return;
    } else {}
    g();
  }
);
```

## prints {"mode":"minify"}: code

```
function r(){return null}function q(){return/a/}x=r().filepath;y=q().source;function f(a){var b=g(a);var n={a:a,b:b};return n}f(()=>{if(!1)return;else if(!1){return}else{}g()});
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function r(){return null}function q(){return/a/}x=r().filepath,y=q().source;function f(a){return{a:a,b:g(a)}}f(()=>{g()});
```

## prints {"mode":"copy"}: code

```
function r(){return null}function q(){return/a/}x=r().filepath;y=q().source;function f(a){var b=g(a);var n={a:a,b:b};return n}f(()=>{if(!1)return;else if(!1){return}else{}g()})
```
