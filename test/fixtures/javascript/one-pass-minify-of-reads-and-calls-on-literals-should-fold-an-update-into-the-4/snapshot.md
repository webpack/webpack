## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] name[14,15] ++/--[15,17] ;[17,18] return[18,24] name[25,26] }[26,27] function[27,35] name[36,37] ([37,38] name[38,39] )[39,40] {[40,41] var[41,44] name[45,46] =[46,47] name[47,48] ++/--[48,50] ;[50,51] return[51,57] name[58,59] **[59,61] num[61,62] }[62,63] function[63,71] name[72,73] ([73,74] name[74,75] )[75,76] {[76,77] name[77,78] _=[78,80] num[80,81] ;[81,82] name[82,83] _=[83,85] num[85,86] ;[86,87] return[87,93] name[94,95] }[95,96] name[96,103] .[103,104] name[104,107] ([107,108] name[108,109] ([109,110] num[110,111] )[111,112] ,[112,113] name[113,114] ([114,115] num[115,116] )[116,117] ,[117,118] name[118,119] ([119,120] num[120,121] )[121,122] )[122,123] end=123
```

## parses: tree

```
Program[0,123] sourceType="module"
  body[0]: FunctionDeclaration[0,27]
    id: Identifier[9,10] name="h"
    params: Identifier[11,12] name="i"
    body: BlockStatement[13,27]
      body[0]: ExpressionStatement[14,18]
        expression: UpdateExpression[14,17] operator="++"
          argument: Identifier[14,15] name="i"
      body[1]: ReturnStatement[18,26]
        argument: Identifier[25,26] name="i"
  body[1]: FunctionDeclaration[27,63]
    id: Identifier[36,37] name="l"
    params: Identifier[38,39] name="i"
    body: BlockStatement[40,63]
      body[0]: VariableDeclaration[41,51] kind="var"
        declarations: VariableDeclarator[45,50]
          id: Identifier[45,46] name="x"
          init: UpdateExpression[47,50] operator="++"
            argument: Identifier[47,48] name="i"
      body[1]: ReturnStatement[51,62]
        argument: BinaryExpression[58,62] operator="**"
          left: Identifier[58,59] name="x"
          right: Literal[61,62] value=2 raw="2"
  body[2]: FunctionDeclaration[63,96]
    id: Identifier[72,73] name="f"
    params: Identifier[74,75] name="a"
    body: BlockStatement[76,96]
      body[0]: ExpressionStatement[77,82]
        expression: AssignmentExpression[77,81] operator="+="
          left: Identifier[77,78] name="a"
          right: Literal[80,81] value=1 raw="1"
      body[1]: ExpressionStatement[82,87]
        expression: AssignmentExpression[82,86] operator="+="
          left: Identifier[82,83] name="a"
          right: Literal[85,86] value=2 raw="2"
      body[2]: ReturnStatement[87,95]
        argument: Identifier[94,95] name="a"
  body[3]: ExpressionStatement[96,123]
    expression: CallExpression[96,123]
      callee: MemberExpression[96,107]
        object: Identifier[96,103] name="console"
        property: Identifier[104,107] name="log"
      arguments[0]: CallExpression[108,112]
        callee: Identifier[108,109] name="h"
        arguments: Literal[110,111] value=1 raw="1"
      arguments[1]: CallExpression[113,117]
        callee: Identifier[113,114] name="l"
        arguments: Literal[115,116] value=3 raw="3"
      arguments[2]: CallExpression[118,122]
        callee: Identifier[118,119] name="f"
        arguments: Literal[120,121] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function h(i) {
  i++;
  return i;
}
function l(i) {
  var x = i++;
  return x ** 2;
}
function f(a) {
  a += 1;
  a += 2;
  return a;
}
console.log(h(1), l(3), f(1));
```

## prints {"mode":"minify"}: code

```
function h(i){i++;return i}function l(i){var x=i++;return x**2}function f(a){a+=1;a+=2;return a}console.log(h(1),l(3),f(1));
```

## prints {"mode":"copy"}: code

```
function h(i){i++;return i}function l(i){var x=i++;return x**2}function f(a){a+=1;a+=2;return a}console.log(h(1),l(3),f(1))
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function h(i){return++i}function l(i){return i++**2}function f(a){return a+=1,a+=2}console.log(h(1),l(3),f(1));
```
