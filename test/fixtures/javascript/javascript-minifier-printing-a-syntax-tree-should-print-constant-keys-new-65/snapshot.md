## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] )[18,19] {[19,20] var[20,23] name[24,25] =[25,26] num[26,27] ;[27,28] var[28,31] name[32,35] =[35,36] name[36,37] ;[37,38] var[38,41] name[42,43] =[43,44] name[44,45] ++/--[45,47] ;[47,48] var[48,51] name[52,53] =[53,54] name[54,55] ++/--[55,57] ;[57,58] name[58,61] ([61,62] name[62,63] ,[63,64] name[64,65] )[65,66] }[66,67] export[67,73] function[74,82] name[83,84] ([84,85] )[85,86] {[86,87] const[87,92] name[93,94] =[94,95] num[95,96] ;[96,97] name[97,98] =[98,99] num[99,100] ;[100,101] return[101,107] name[108,109] }[109,110] export[110,116] function[117,125] name[126,127] ([127,128] name[128,129] )[129,130] {[130,131] var[131,134] name[135,136] =[136,137] name[137,138] ++/--[138,140] ;[140,141] return[141,147] name[148,149] **[149,151] num[151,152] }[152,153] end=153
```

## parses: tree

```
Program[0,153] sourceType="module"
  body[0]: ExportNamedDeclaration[0,67]
    declaration: FunctionDeclaration[7,67]
      id: Identifier[16,17] name="f"
      body: BlockStatement[19,67]
        body[0]: VariableDeclaration[20,28] kind="var"
          declarations: VariableDeclarator[24,27]
            id: Identifier[24,25] name="i"
            init: Literal[26,27] value=0 raw="0"
        body[1]: VariableDeclaration[28,38] kind="var"
          declarations: VariableDeclarator[32,37]
            id: Identifier[32,35] name="log"
            init: Identifier[36,37] name="g"
        body[2]: VariableDeclaration[38,48] kind="var"
          declarations: VariableDeclarator[42,47]
            id: Identifier[42,43] name="x"
            init: UpdateExpression[44,47] operator="++"
              argument: Identifier[44,45] name="i"
        body[3]: VariableDeclaration[48,58] kind="var"
          declarations: VariableDeclarator[52,57]
            id: Identifier[52,53] name="y"
            init: UpdateExpression[54,57] operator="++"
              argument: Identifier[54,55] name="i"
        body[4]: ExpressionStatement[58,66]
          expression: CallExpression[58,66]
            callee: Identifier[58,61] name="log"
            arguments[0]: Identifier[62,63] name="y"
            arguments[1]: Identifier[64,65] name="x"
  body[1]: ExportNamedDeclaration[67,110]
    declaration: FunctionDeclaration[74,110]
      id: Identifier[83,84] name="k"
      body: BlockStatement[86,110]
        body[0]: VariableDeclaration[87,97] kind="const"
          declarations: VariableDeclarator[93,96]
            id: Identifier[93,94] name="a"
            init: Literal[95,96] value=1 raw="1"
        body[1]: ExpressionStatement[97,101]
          expression: AssignmentExpression[97,100] operator="="
            left: Identifier[97,98] name="a"
            right: Literal[99,100] value=2 raw="2"
        body[2]: ReturnStatement[101,109]
          argument: Identifier[108,109] name="a"
  body[2]: ExportNamedDeclaration[110,153]
    declaration: FunctionDeclaration[117,153]
      id: Identifier[126,127] name="m"
      params: Identifier[128,129] name="i"
      body: BlockStatement[130,153]
        body[0]: VariableDeclaration[131,141] kind="var"
          declarations: VariableDeclarator[135,140]
            id: Identifier[135,136] name="x"
            init: UpdateExpression[137,140] operator="++"
              argument: Identifier[137,138] name="i"
        body[1]: ReturnStatement[141,152]
          argument: BinaryExpression[148,152] operator="**"
            left: Identifier[148,149] name="x"
            right: Literal[151,152] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
export function f() {
  var i = 0;
  var log = g;
  var x = i++;
  var y = i++;
  log(y, x);
}
export function k() {
  const a = 1;
  a = 2;
  return a;
}
export function m(i) {
  var x = i++;
  return x ** 2;
}
```

## prints {"mode":"minify"}: code

```
export function f(){var i=0;var log=g;var x=i++;var y=i++;log(y,x)}export function k(){const a=1;a=2;return a}export function m(i){var x=i++;return x**2}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export function f(){var r=0,n=g,o=r++;n(r++,o)}export function k(){const r=1;return r=2}export function m(r){return r++**2}
```

## prints {"mode":"copy"}: code

```
export function f(){var i=0;var log=g;var x=i++;var y=i++;log(y,x)}export function k(){const a=1;a=2;return a}export function m(i){var x=i++;return x**2}
```
