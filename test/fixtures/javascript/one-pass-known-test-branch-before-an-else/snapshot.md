## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,28] ([28,29] name[29,34] )[34,35] {[36,37] return[39,45] name[46,51] ;[51,52] }[53,54] function[55,63] name[64,67] ([67,68] name[68,69] ,[69,70] name[71,72] )[72,73] {[74,75] if[77,79] ([80,81] name[81,82] )[82,83] if[86,88] ([89,90] num[90,91] )[91,92] if[96,98] ([99,100] name[100,105] ([105,106] name[106,107] )[107,108] )[108,109] num[110,111] ;[111,112] else[116,120] name[121,124] .[124,125] name[125,129] ([129,130] string[130,137|131,136]="inner" )[137,138] ;[138,139] else[142,146] name[147,150] .[150,151] name[151,155] ([155,156] string[156,162|157,161]="dead" )[162,163] ;[163,164] else[166,170] name[171,174] .[174,175] name[175,179] ([179,180] string[180,187|181,186]="outer" )[187,188] ;[188,189] }[190,191] name[192,195] ([195,196] false[196,201] ,[201,202] true[203,207] )[207,208] ;[208,209] name[210,213] ([213,214] true[214,218] ,[218,219] false[220,225] )[225,226] ;[226,227] name[228,235] .[235,236] name[236,239] ([239,240] name[240,243] .[243,244] name[244,248] ([248,249] )[249,250] )[250,251] ;[251,252] end=253
```

## parses: tree

```
Program[0,253] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,54]
    id: Identifier[23,28] name="check"
    params: Identifier[29,34] name="value"
    body: BlockStatement[36,54]
      body: ReturnStatement[39,52]
        argument: Identifier[46,51] name="value"
  body[2]: FunctionDeclaration[55,191]
    id: Identifier[64,67] name="run"
    params[0]: Identifier[68,69] name="x"
    params[1]: Identifier[71,72] name="y"
    body: BlockStatement[74,191]
      body: IfStatement[77,189]
        test: Identifier[81,82] name="x"
        consequent: IfStatement[86,164]
          test: Literal[90,91] value=2 raw="2"
          consequent: IfStatement[96,139]
            test: CallExpression[100,108]
              callee: Identifier[100,105] name="check"
              arguments: Identifier[106,107] name="y"
            consequent: ExpressionStatement[110,112]
              expression: Literal[110,111] value=0 raw="0"
            alternate: ExpressionStatement[121,139]
              expression: CallExpression[121,138]
                callee: MemberExpression[121,129]
                  object: Identifier[121,124] name="log"
                  property: Identifier[125,129] name="push"
                arguments: Literal[130,137] value="inner" raw="\"inner\""
          alternate: ExpressionStatement[147,164]
            expression: CallExpression[147,163]
              callee: MemberExpression[147,155]
                object: Identifier[147,150] name="log"
                property: Identifier[151,155] name="push"
              arguments: Literal[156,162] value="dead" raw="\"dead\""
        alternate: ExpressionStatement[171,189]
          expression: CallExpression[171,188]
            callee: MemberExpression[171,179]
              object: Identifier[171,174] name="log"
              property: Identifier[175,179] name="push"
            arguments: Literal[180,187] value="outer" raw="\"outer\""
  body[3]: ExpressionStatement[192,209]
    expression: CallExpression[192,208]
      callee: Identifier[192,195] name="run"
      arguments[0]: Literal[196,201] value=false raw="false"
      arguments[1]: Literal[203,207] value=true raw="true"
  body[4]: ExpressionStatement[210,227]
    expression: CallExpression[210,226]
      callee: Identifier[210,213] name="run"
      arguments[0]: Literal[214,218] value=true raw="true"
      arguments[1]: Literal[220,225] value=false raw="false"
  body[5]: ExpressionStatement[228,252]
    expression: CallExpression[228,251]
      callee: MemberExpression[228,239]
        object: Identifier[228,235] name="console"
        property: Identifier[236,239] name="log"
      arguments: CallExpression[240,250]
        callee: MemberExpression[240,248]
          object: Identifier[240,243] name="log"
          property: Identifier[244,248] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function check(value) {
  return value;
}
function run(x, y) {
  if (x) if (2) if (check(y)) 0; else log.push("inner"); else log.push(
    "dead"
  ); else log.push("outer");
}
run(false, true);
run(true, false);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function check(value){return value}function run(x,y){if(x)if(2)if(check(y))0;else log.push("inner");else log.push("dead");else log.push("outer")}run(false,true);run(true,false);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function check(e){return e}function run(e,l){if(e){if(!check(l))log.push("inner")}else log.push("outer")}run(!1,!0),run(!0,!1),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function check(value) {
	return value;
}
function run(x, y) {
	if (x)
		if (2)
			if (check(y)) 0;
			else log.push("inner");
		else log.push("dead");
	else log.push("outer");
}
run(false, true);
run(true, false);
console.log(log.join());

```
