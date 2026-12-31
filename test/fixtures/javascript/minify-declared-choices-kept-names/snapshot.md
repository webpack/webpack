## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,20] )[20,21] {[22,23] if[24,26] ([27,28] name[28,33] )[33,34] var[35,38] name[39,45] =[46,47] function[48,56] ([57,58] )[58,59] {[60,61] }[61,62] ;[62,63] else[64,68] name[69,75] =[76,77] ([78,79] )[79,80] =>[81,83] {[84,85] }[85,86] ;[86,87] return[88,94] name[95,102] .[102,103] name[103,106] ([106,107] name[107,113] .[113,114] name[114,118] ,[118,119] name[120,126] .[126,127] name[127,131] )[131,132] ;[132,133] }[134,135] function[136,144] name[145,149] ([149,150] name[150,155] )[155,156] {[157,158] if[159,161] ([162,163] name[163,168] )[168,169] var[170,173] name[174,180] =[181,182] class[183,188] {[189,190] }[190,191] ;[191,192] else[193,197] name[198,204] =[205,206] num[207,208] ;[208,209] return[210,216] name[217,224] .[224,225] name[225,228] ([228,229] name[229,235] .[235,236] name[236,240] ,[240,241] name[242,248] .[248,249] name[249,253] )[253,254] ;[254,255] }[256,257] for[258,261] ([262,263] const[263,268] name[269,274] name[275,277] [[278,279] num[279,280] ,[280,281] num[282,283] ][283,284] )[284,285] {[286,287] name[288,293] ([293,294] name[294,299] )[299,300] ;[300,301] name[302,306] ([306,307] name[307,312] )[312,313] ;[313,314] }[315,316] end=317
```

## parses: tree

```
Program[0,317] sourceType="module"
  body[0]: FunctionDeclaration[0,135]
    id: Identifier[9,14] name="named"
    params: Identifier[15,20] name="value"
    body: BlockStatement[22,135]
      body[0]: IfStatement[24,87]
        test: Identifier[28,33] name="value"
        consequent: VariableDeclaration[35,63] kind="var"
          declarations: VariableDeclarator[39,62]
            id: Identifier[39,45] name="chosen"
            init: FunctionExpression[48,62]
              body: BlockStatement[60,62]
        alternate: ExpressionStatement[69,87]
          expression: AssignmentExpression[69,86] operator="="
            left: Identifier[69,75] name="chosen"
            right: ArrowFunctionExpression[78,86]
              body: BlockStatement[84,86]
      body[1]: ReturnStatement[88,133]
        argument: CallExpression[95,132]
          callee: MemberExpression[95,106]
            object: Identifier[95,102] name="console"
            property: Identifier[103,106] name="log"
          arguments[0]: MemberExpression[107,118]
            object: Identifier[107,113] name="chosen"
            property: Identifier[114,118] name="name"
          arguments[1]: MemberExpression[120,131]
            object: Identifier[120,126] name="chosen"
            property: Identifier[127,131] name="name"
  body[1]: FunctionDeclaration[136,257]
    id: Identifier[145,149] name="half"
    params: Identifier[150,155] name="value"
    body: BlockStatement[157,257]
      body[0]: IfStatement[159,209]
        test: Identifier[163,168] name="value"
        consequent: VariableDeclaration[170,192] kind="var"
          declarations: VariableDeclarator[174,191]
            id: Identifier[174,180] name="chosen"
            init: ClassExpression[183,191]
              body: ClassBody[189,191]
        alternate: ExpressionStatement[198,209]
          expression: AssignmentExpression[198,208] operator="="
            left: Identifier[198,204] name="chosen"
            right: Literal[207,208] value=2 raw="2"
      body[1]: ReturnStatement[210,255]
        argument: CallExpression[217,254]
          callee: MemberExpression[217,228]
            object: Identifier[217,224] name="console"
            property: Identifier[225,228] name="log"
          arguments[0]: MemberExpression[229,240]
            object: Identifier[229,235] name="chosen"
            property: Identifier[236,240] name="name"
          arguments[1]: MemberExpression[242,253]
            object: Identifier[242,248] name="chosen"
            property: Identifier[249,253] name="name"
  body[2]: ForOfStatement[258,316]
    left: VariableDeclaration[263,274] kind="const"
      declarations: VariableDeclarator[269,274]
        id: Identifier[269,274] name="value"
    right: ArrayExpression[278,284]
      elements[0]: Literal[279,280] value=0 raw="0"
      elements[1]: Literal[282,283] value=1 raw="1"
    body: BlockStatement[286,316]
      body[0]: ExpressionStatement[288,301]
        expression: CallExpression[288,300]
          callee: Identifier[288,293] name="named"
          arguments: Identifier[294,299] name="value"
      body[1]: ExpressionStatement[302,314]
        expression: CallExpression[302,313]
          callee: Identifier[302,306] name="half"
          arguments: Identifier[307,312] name="value"
```

## prints {"mode":"beautify"}: code

```
function named(value) {
  if (value) var chosen = function () {}; else chosen = () => {};
  return console.log(chosen.name, chosen.name);
}
function half(value) {
  if (value) var chosen = class {}; else chosen = 2;
  return console.log(chosen.name, chosen.name);
}
for (const value of [0, 1]) {
  named(value);
  half(value);
}
```

## prints {"mode":"minify"}: code

```
function named(value){if(value)var chosen=function(){};else chosen=()=>{};return console.log(chosen.name,chosen.name)}function half(value){if(value)var chosen=class{};else chosen=2;return console.log(chosen.name,chosen.name)}for(const value of[0,1]){named(value);half(value)}
```

## prints {"mode":"minify","compress":{"toplevel":false,"keep_fnames":true,"keep_classnames":true},"mangle":false}: code

```
function named(value){if(value)var chosen=function(){};else chosen=()=>{};return console.log(chosen.name,chosen.name)}function half(value){if(value)var chosen=class{};else chosen=2;return console.log(chosen.name,chosen.name)}for(let value of[0,1])named(value),half(value);
```

## prints {"mode":"copy"}: code

```
function named(value) { if (value) var chosen = function () {}; else chosen = () => {}; return console.log(chosen.name, chosen.name); }
function half(value) { if (value) var chosen = class {}; else chosen = 2; return console.log(chosen.name, chosen.name); }
for (const value of [0, 1]) { named(value); half(value); }

```
