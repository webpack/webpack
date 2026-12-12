## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,26] ([26,27] name[27,31] )[31,32] {[33,34] name[36,39] .[39,40] name[40,44] ([44,45] name[45,49] )[49,50] ;[50,51] }[52,53] function[54,62] name[63,69] ([69,70] name[70,71] ,[71,72] name[73,74] ,[74,75] name[76,77] )[77,78] {[79,80] if[82,84] ([85,86] name[86,87] )[87,88] if[89,91] ([92,93] name[93,94] )[94,95] if[96,98] ([99,100] name[100,101] )[101,102] name[103,106] ([106,107] string[107,112|108,111]="all" )[112,113] ;[113,114] if[116,118] ([119,120] !/~[120,121] name[121,122] )[122,123] {[124,125] if[128,130] ([131,132] !/~[132,133] name[133,134] )[134,135] name[136,139] ([139,140] string[140,146|141,145]="none" )[146,147] ;[147,148] }[150,151] return[153,159] name[160,161] ;[161,162] }[163,164] name[165,171] ([171,172] num[172,173] ,[173,174] num[175,176] ,[176,177] num[178,179] )[179,180] ;[180,181] name[182,188] ([188,189] num[189,190] ,[190,191] num[192,193] ,[193,194] num[195,196] )[196,197] ;[197,198] name[199,205] ([205,206] num[206,207] ,[207,208] num[209,210] ,[210,211] num[212,213] )[213,214] ;[214,215] name[216,223] .[223,224] name[224,227] ([227,228] name[228,231] .[231,232] name[232,236] ([236,237] )[237,238] )[238,239] ;[239,240] end=241
```

## parses: tree

```
Program[0,241] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,53]
    id: Identifier[23,26] name="use"
    params: Identifier[27,31] name="name"
    body: BlockStatement[33,53]
      body: ExpressionStatement[36,51]
        expression: CallExpression[36,50]
          callee: MemberExpression[36,44]
            object: Identifier[36,39] name="log"
            property: Identifier[40,44] name="push"
          arguments: Identifier[45,49] name="name"
  body[2]: FunctionDeclaration[54,164]
    id: Identifier[63,69] name="nested"
    params[0]: Identifier[70,71] name="a"
    params[1]: Identifier[73,74] name="b"
    params[2]: Identifier[76,77] name="c"
    body: BlockStatement[79,164]
      body[0]: IfStatement[82,114]
        test: Identifier[86,87] name="a"
        consequent: IfStatement[89,114]
          test: Identifier[93,94] name="b"
          consequent: IfStatement[96,114]
            test: Identifier[100,101] name="c"
            consequent: ExpressionStatement[103,114]
              expression: CallExpression[103,113]
                callee: Identifier[103,106] name="use"
                arguments: Literal[107,112] value="all" raw="\"all\""
      body[1]: IfStatement[116,151]
        test: UnaryExpression[120,122] prefix operator="!"
          argument: Identifier[121,122] name="a"
        consequent: BlockStatement[124,151]
          body: IfStatement[128,148]
            test: UnaryExpression[132,134] prefix operator="!"
              argument: Identifier[133,134] name="b"
            consequent: ExpressionStatement[136,148]
              expression: CallExpression[136,147]
                callee: Identifier[136,139] name="use"
                arguments: Literal[140,146] value="none" raw="\"none\""
      body[2]: ReturnStatement[153,162]
        argument: Identifier[160,161] name="a"
  body[3]: ExpressionStatement[165,181]
    expression: CallExpression[165,180]
      callee: Identifier[165,171] name="nested"
      arguments[0]: Literal[172,173] value=1 raw="1"
      arguments[1]: Literal[175,176] value=1 raw="1"
      arguments[2]: Literal[178,179] value=1 raw="1"
  body[4]: ExpressionStatement[182,198]
    expression: CallExpression[182,197]
      callee: Identifier[182,188] name="nested"
      arguments[0]: Literal[189,190] value=0 raw="0"
      arguments[1]: Literal[192,193] value=0 raw="0"
      arguments[2]: Literal[195,196] value=0 raw="0"
  body[5]: ExpressionStatement[199,215]
    expression: CallExpression[199,214]
      callee: Identifier[199,205] name="nested"
      arguments[0]: Literal[206,207] value=1 raw="1"
      arguments[1]: Literal[209,210] value=0 raw="0"
      arguments[2]: Literal[212,213] value=1 raw="1"
  body[6]: ExpressionStatement[216,240]
    expression: CallExpression[216,239]
      callee: MemberExpression[216,227]
        object: Identifier[216,223] name="console"
        property: Identifier[224,227] name="log"
      arguments: CallExpression[228,238]
        callee: MemberExpression[228,236]
          object: Identifier[228,231] name="log"
          property: Identifier[232,236] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function use(name) {
  log.push(name);
}
function nested(a, b, c) {
  if (a) if (b) if (c) use("all");
  if (!a) {
    if (!b) use("none");
  }
  return a;
}
nested(1, 1, 1);
nested(0, 0, 0);
nested(1, 0, 1);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function use(name){log.push(name)}function nested(a,b,c){if(a)if(b)if(c)use("all");if(!a){if(!b)use("none")}return a}nested(1,1,1);nested(0,0,0);nested(1,0,1);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function use(name){log.push(name)}function nested(a,b,c){return a&&b&&c&&use("all"),!a&&!b&&use("none"),a}nested(1,1,1),nested(0,0,0),nested(1,0,1),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function use(name){log.push(name)}function nested(a,b,c){return a&&b&&c&&use(`all`),!a&&!b&&use(`none`),a}nested(1,1,1),nested(0,0,0),nested(1,0,1),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function use(name) {
	log.push(name);
}
function nested(a, b, c) {
	if (a) if (b) if (c) use("all");
	if (!a) {
		if (!b) use("none");
	}
	return a;
}
nested(1, 1, 1);
nested(0, 0, 0);
nested(1, 0, 1);
console.log(log.join());

```
