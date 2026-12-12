## tokenizes: tokens

```
comment[0,63|2,63|0,2]// var[64,67] name[68,72] =[73,74] [[75,76] ][76,77] ;[77,78] var[79,82] name[83,84] =[85,86] num[87,88] ;[88,89] name[90,94] .[94,95] name[95,99] ([99,100] name[100,101] )[101,102] ;[102,103] name[104,105] =[106,107] num[108,109] ;[109,110] name[111,115] .[115,116] name[116,120] ([120,121] name[121,122] )[122,123] ;[123,124] var[125,128] name[129,130] =[131,132] num[133,134] ;[134,135] name[136,137] =[138,139] num[140,141] ;[141,142] name[143,150] .[150,151] name[151,154] ([154,155] name[155,159] .[159,160] name[160,164] ([164,165] )[165,166] ,[166,167] name[168,169] )[169,170] ;[170,171] export[172,178] {[179,180] name[181,182] ,[182,183] name[184,188] }[189,190] ;[190,191] export[192,198] default[199,206] name[207,208] ;[208,209] end=210
```

## parses: tree

```
Program[0,210] sourceType="module"
  body[0]: VariableDeclaration[64,78] kind="var"
    declarations: VariableDeclarator[68,77]
      id: Identifier[68,72] name="data"
      init: ArrayExpression[75,77]
  body[1]: VariableDeclaration[79,89] kind="var"
    declarations: VariableDeclarator[83,88]
      id: Identifier[83,84] name="a"
      init: Literal[87,88] value=1 raw="1"
  body[2]: ExpressionStatement[90,103]
    expression: CallExpression[90,102]
      callee: MemberExpression[90,99]
        object: Identifier[90,94] name="data"
        property: Identifier[95,99] name="push"
      arguments: Identifier[100,101] name="a"
  body[3]: ExpressionStatement[104,110]
    expression: AssignmentExpression[104,109] operator="="
      left: Identifier[104,105] name="a"
      right: Literal[108,109] value=2 raw="2"
  body[4]: ExpressionStatement[111,124]
    expression: CallExpression[111,123]
      callee: MemberExpression[111,120]
        object: Identifier[111,115] name="data"
        property: Identifier[116,120] name="push"
      arguments: Identifier[121,122] name="a"
  body[5]: VariableDeclaration[125,135] kind="var"
    declarations: VariableDeclarator[129,134]
      id: Identifier[129,130] name="b"
      init: Literal[133,134] value=3 raw="3"
  body[6]: ExpressionStatement[136,142]
    expression: AssignmentExpression[136,141] operator="="
      left: Identifier[136,137] name="b"
      right: Literal[140,141] value=4 raw="4"
  body[7]: ExpressionStatement[143,171]
    expression: CallExpression[143,170]
      callee: MemberExpression[143,154]
        object: Identifier[143,150] name="console"
        property: Identifier[151,154] name="log"
      arguments[0]: CallExpression[155,166]
        callee: MemberExpression[155,164]
          object: Identifier[155,159] name="data"
          property: Identifier[160,164] name="join"
      arguments[1]: Identifier[168,169] name="b"
  body[8]: ExportNamedDeclaration[172,191]
    specifiers[0]: ExportSpecifier[181,182]
      local: Identifier[181,182] name="a"
      exported: Identifier[181,182] name="a"
    specifiers[1]: ExportSpecifier[184,188]
      local: Identifier[184,188] name="data"
      exported: Identifier[184,188] name="data"
  body[9]: ExportDefaultDeclaration[192,209]
    declaration: Identifier[207,208] name="b"
```

## prints {"mode":"beautify"}: code

```
var data = [];
var a = 1;
data.push(a);
a = 2;
data.push(a);
var b = 3;
b = 4;
console.log(data.join(), b);
export { a, data };
export default b;
```

## prints {"mode":"minify"}: code

```
var data=[];var a=1;data.push(a);a=2;data.push(a);var b=3;b=4;console.log(data.join(),b);export{a,data};export default b;
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":true}: code

```
var data=[],a=1;data.push(a),a=2,data.push(a),console.log(data.join(),4);export{a,data};export default 4;
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
var t=[],a=1;t.push(a),a=2,t.push(a),console.log(t.join(),4);export{a,t as data};export default 4;
```

## prints {"mode":"copy"}: code

```
// An exported name is a live binding: its reads keep the name.
var data = [];
var a = 1;
data.push(a);
a = 2;
data.push(a);
var b = 3;
b = 4;
console.log(data.join(), b);
export { a, data };
export default b;

```
