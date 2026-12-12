## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] var[17,20] name[21,22] =[23,24] {[25,26] name[27,28] :[28,29] name[30,31] ([31,32] )[32,33] }[34,35] ,[35,36] name[37,38] =[39,40] [[41,42] name[42,43] ([43,44] )[44,45] ,[45,46] num[47,48] ][48,49] ,[49,50] name[51,52] =[53,54] !/~[55,56] name[56,57] ([57,58] )[58,59] ;[59,60] var[62,65] name[66,71] =[72,73] name[74,75] instanceof[76,86] name[87,88] ||[89,91] name[92,93] instanceof[94,104] name[105,106] ;[106,107] var[109,112] name[113,122] =[123,124] !/~[125,126] name[126,131] ||[132,134] ([135,136] name[136,137] &&[138,140] name[141,142] .[142,143] name[143,147] ==/!=/===/!==[148,151] this[152,156] )[156,157] ;[157,158] if[160,162] ([163,164] name[164,173] )[173,174] name[175,176] ([176,177] )[177,178] ;[178,179] }[180,181] name[182,185] .[185,186] name[186,187] =[188,189] name[190,191] ;[191,192] end=193
```

## parses: tree

```
Program[0,193] sourceType="module"
  body[0]: FunctionDeclaration[0,181]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="p"
    body: BlockStatement[14,181]
      body[0]: VariableDeclaration[17,60] kind="var"
        declarations[0]: VariableDeclarator[21,35]
          id: Identifier[21,22] name="x"
          init: ObjectExpression[25,35]
            properties: Property[27,33] kind="init"
              key: Identifier[27,28] name="y"
              value: CallExpression[30,33]
                callee: Identifier[30,31] name="g"
        declarations[1]: VariableDeclarator[37,49]
          id: Identifier[37,38] name="s"
          init: ArrayExpression[41,49]
            elements[0]: CallExpression[42,45]
              callee: Identifier[42,43] name="h"
            elements[1]: Literal[47,48] value=1 raw="1"
        declarations[2]: VariableDeclarator[51,59]
          id: Identifier[51,52] name="t"
          init: UnaryExpression[55,59] prefix operator="!"
            argument: CallExpression[56,59]
              callee: Identifier[56,57] name="k"
      body[1]: VariableDeclaration[62,107] kind="var"
        declarations: VariableDeclarator[66,106]
          id: Identifier[66,71] name="inFor"
          init: LogicalExpression[74,106] operator="||"
            left: BinaryExpression[74,88] operator="instanceof"
              left: Identifier[74,75] name="p"
              right: Identifier[87,88] name="A"
            right: BinaryExpression[92,106] operator="instanceof"
              left: Identifier[92,93] name="p"
              right: Identifier[105,106] name="B"
      body[2]: VariableDeclaration[109,158] kind="var"
        declarations: VariableDeclarator[113,157]
          id: Identifier[113,122] name="semicolon"
          init: LogicalExpression[125,157] operator="||"
            left: UnaryExpression[125,131] prefix operator="!"
              argument: Identifier[126,131] name="inFor"
            right: LogicalExpression[136,156] operator="&&"
              left: Identifier[136,137] name="p"
              right: BinaryExpression[141,156] operator="!=="
                left: MemberExpression[141,147]
                  object: Identifier[141,142] name="p"
                  property: Identifier[143,147] name="init"
                right: ThisExpression[152,156]
      body[3]: IfStatement[160,179]
        test: Identifier[164,173] name="semicolon"
        consequent: ExpressionStatement[175,179]
          expression: CallExpression[175,178]
            callee: Identifier[175,176] name="m"
  body[1]: ExpressionStatement[182,192]
    expression: AssignmentExpression[182,191] operator="="
      left: MemberExpression[182,187]
        object: Identifier[182,185] name="out"
        property: Identifier[186,187] name="f"
      right: Identifier[190,191] name="f"
```

## prints {"mode":"beautify"}: code

```
function f(p) {
  var x = { y: g() }, s = [h(), 1], t = !k();
  var inFor = p instanceof A || p instanceof B;
  var semicolon = !inFor || p && p.init !== this;
  if (semicolon) m();
}
out.f = f;
```

## prints {"mode":"minify"}: code

```
function f(p){var x={y:g()},s=[h(),1],t=!k();var inFor=p instanceof A||p instanceof B;var semicolon=!inFor||p&&p.init!==this;if(semicolon)m()}out.f=f;
```

## prints {"mode":"minify","compress":{"ecma":2020,"toplevel":true},"ecma":2020,"mangle":false}: code

```
out.f=function(p){g(),h(),k();if(!(p instanceof A||p instanceof B)||p&&p.init!==this)m()};
```

## prints {"mode":"copy"}: code

```
function f(p) {
	var x = { y: g() }, s = [h(), 1], t = !k();
	var inFor = p instanceof A || p instanceof B;
	var semicolon = !inFor || (p && p.init !== this);
	if (semicolon) m();
}
out.f = f;

```
