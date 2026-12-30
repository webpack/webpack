## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] string[19,22|20,21]="a" ;[22,23] var[23,26] name[27,28] =[28,29] name[29,30] ;[30,31] return[31,37] name[38,39] ==/!=/===/!==[39,41] null[41,45] ?[45,46] name[46,47] .[47,48] name[48,49] :[49,50] void[50,54] num[55,56] }[56,57] function[57,65] name[66,67] ([67,68] )[68,69] {[69,70] const[70,75] name[76,77] =[77,78] {[78,79] name[79,80] :[80,81] +/-[81,82] num[82,83] }[83,84] ;[84,85] name[85,88] name[89,90] =[90,91] name[91,92] .[92,93] name[93,94] ;[94,95] return[95,101] name[102,103] ==/!=/===/!==[103,105] null[105,109] ?[109,110] name[110,111] .[111,112] name[112,113] :[113,114] void[114,118] num[119,120] }[120,121] function[121,129] name[130,131] ([131,132] )[132,133] {[133,134] name[134,137] name[138,139] =[139,140] ([140,141] ([141,142] )[142,143] =>[143,145] +/-[145,146] num[146,147] )[147,148] ([148,149] )[149,150] ;[150,151] return[151,157] name[158,159] ==/!=/===/!==[159,161] null[161,165] ?[165,166] name[166,167] .[167,168] name[168,169] :[169,170] void[170,174] num[175,176] }[176,177] function[177,185] name[186,187] ([187,188] )[188,189] {[189,190] name[190,193] name[194,195] =[195,196] name[196,202] ([202,203] num[203,204] )[204,205] ;[205,206] return[206,212] name[213,214] ==/!=/===/!==[214,216] null[216,220] ?[220,221] name[221,222] .[222,223] name[223,224] :[224,225] void[225,229] num[230,231] }[231,232] end=232
```

## parses: tree

```
Program[0,232] sourceType="module"
  body[0]: FunctionDeclaration[0,57]
    id: Identifier[9,10] name="i"
    body: BlockStatement[12,57]
      body[0]: VariableDeclaration[13,23] kind="var"
        declarations: VariableDeclarator[17,22]
          id: Identifier[17,18] name="s"
          init: Literal[19,22] value="a" raw="\"a\""
      body[1]: VariableDeclaration[23,31] kind="var"
        declarations: VariableDeclarator[27,30]
          id: Identifier[27,28] name="x"
          init: Identifier[29,30] name="s"
      body[2]: ReturnStatement[31,56]
        argument: ConditionalExpression[38,56]
          test: BinaryExpression[38,45] operator="!="
            left: Identifier[38,39] name="x"
            right: Literal[41,45] raw="null"
          consequent: MemberExpression[46,49]
            object: Identifier[46,47] name="x"
            property: Identifier[48,49] name="y"
          alternate: UnaryExpression[50,56] prefix operator="void"
            argument: Literal[55,56] value=0 raw="0"
  body[1]: FunctionDeclaration[57,121]
    id: Identifier[66,67] name="j"
    body: BlockStatement[69,121]
      body[0]: VariableDeclaration[70,85] kind="const"
        declarations: VariableDeclarator[76,84]
          id: Identifier[76,77] name="o"
          init: ObjectExpression[78,84]
            properties: Property[79,83] kind="init"
              key: Identifier[79,80] name="p"
              value: UnaryExpression[81,83] prefix operator="-"
                argument: Literal[82,83] value=1 raw="1"
      body[1]: VariableDeclaration[85,95] kind="let"
        declarations: VariableDeclarator[89,94]
          id: Identifier[89,90] name="x"
          init: MemberExpression[91,94]
            object: Identifier[91,92] name="o"
            property: Identifier[93,94] name="p"
      body[2]: ReturnStatement[95,120]
        argument: ConditionalExpression[102,120]
          test: BinaryExpression[102,109] operator="!="
            left: Identifier[102,103] name="x"
            right: Literal[105,109] raw="null"
          consequent: MemberExpression[110,113]
            object: Identifier[110,111] name="x"
            property: Identifier[112,113] name="y"
          alternate: UnaryExpression[114,120] prefix operator="void"
            argument: Literal[119,120] value=0 raw="0"
  body[2]: FunctionDeclaration[121,177]
    id: Identifier[130,131] name="q"
    body: BlockStatement[133,177]
      body[0]: VariableDeclaration[134,151] kind="let"
        declarations: VariableDeclarator[138,150]
          id: Identifier[138,139] name="x"
          init: CallExpression[140,150]
            callee: ArrowFunctionExpression[141,147] expression
              body: UnaryExpression[145,147] prefix operator="-"
                argument: Literal[146,147] value=1 raw="1"
      body[1]: ReturnStatement[151,176]
        argument: ConditionalExpression[158,176]
          test: BinaryExpression[158,165] operator="!="
            left: Identifier[158,159] name="x"
            right: Literal[161,165] raw="null"
          consequent: MemberExpression[166,169]
            object: Identifier[166,167] name="x"
            property: Identifier[168,169] name="y"
          alternate: UnaryExpression[170,176] prefix operator="void"
            argument: Literal[175,176] value=0 raw="0"
  body[3]: FunctionDeclaration[177,232]
    id: Identifier[186,187] name="r"
    body: BlockStatement[189,232]
      body[0]: VariableDeclaration[190,206] kind="let"
        declarations: VariableDeclarator[194,205]
          id: Identifier[194,195] name="x"
          init: CallExpression[196,205]
            callee: Identifier[196,202] name="String"
            arguments: Literal[203,204] value=1 raw="1"
      body[1]: ReturnStatement[206,231]
        argument: ConditionalExpression[213,231]
          test: BinaryExpression[213,220] operator="!="
            left: Identifier[213,214] name="x"
            right: Literal[216,220] raw="null"
          consequent: MemberExpression[221,224]
            object: Identifier[221,222] name="x"
            property: Identifier[223,224] name="y"
          alternate: UnaryExpression[225,231] prefix operator="void"
            argument: Literal[230,231] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function i() {
  var s = "a";
  var x = s;
  return x != null ? x.y : void 0;
}
function j() {
  const o = { p: -1 };
  let x = o.p;
  return x != null ? x.y : void 0;
}
function q() {
  let x = (() => -1)();
  return x != null ? x.y : void 0;
}
function r() {
  let x = String(1);
  return x != null ? x.y : void 0;
}
```

## prints {"mode":"minify"}: code

```
function i(){var s="a";var x=s;return x!=null?x.y:void 0}function j(){const o={p:-1};let x=o.p;return x!=null?x.y:void 0}function q(){let x=(()=>-1)();return x!=null?x.y:void 0}function r(){let x=String(1);return x!=null?x.y:void 0}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function i(){return`a`.y}function j(){let o_p=-1;return o_p?.y}function q(){return(-1).y}function r(){return`1`.y}
```

## prints {"mode":"copy"}: code

```
function i(){var s="a";var x=s;return x!=null?x.y:void 0}function j(){const o={p:-1};let x=o.p;return x!=null?x.y:void 0}function q(){let x=(()=>-1)();return x!=null?x.y:void 0}function r(){let x=String(1);return x!=null?x.y:void 0}
```
