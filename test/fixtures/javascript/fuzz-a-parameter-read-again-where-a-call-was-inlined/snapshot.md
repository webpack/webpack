## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] function[11,19] name[20,27] ([27,28] )[28,29] {[30,31] }[31,32] function[33,41] name[42,45] ([45,46] name[46,51] ,[51,52] name[53,59] )[59,60] {[61,62] name[64,70] ,[70,71] name[72,79] .[79,80] name[80,83] ([83,84] name[84,85] )[85,86] ;[86,87] }[88,89] function[90,98] name[99,104] ([104,105] name[105,110] )[110,111] {[112,113] if[115,117] ([118,119] name[119,124] )[124,125] return[126,132] name[133,136] ([136,137] num[137,138] ,[138,139] name[140,145] )[145,146] ;[146,147] return[149,155] num[156,157] ;[157,158] }[159,160] function[161,169] name[170,173] ([173,174] name[174,178] ,[178,179] name[180,183] ,[183,184] name[185,186] )[186,187] {[188,189] if[191,193] ([194,195] name[195,200] ([200,201] name[201,202] )[202,203] )[203,204] {[205,206] }[208,209] else[210,214] num[215,216] ;[216,217] }[218,219] name[220,223] ([223,224] num[224,225] ,[225,226] num[227,228] ,[228,229] name[230,237] ([237,238] num[238,239] )[239,240] )[240,241] ;[241,242] end=243
```

## parses: tree

```
Program[0,243] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="e"
      init: Literal[8,9] value=1 raw="1"
  body[1]: FunctionDeclaration[11,32]
    id: Identifier[20,27] name="nothing"
    body: BlockStatement[30,32]
  body[2]: FunctionDeclaration[33,89]
    id: Identifier[42,45] name="log"
    params[0]: Identifier[46,51] name="value"
    params[1]: Identifier[53,59] name="unused"
    body: BlockStatement[61,89]
      body: ExpressionStatement[64,87]
        expression: SequenceExpression[64,86]
          expressions[0]: Identifier[64,70] name="unused"
          expressions[1]: CallExpression[72,86]
            callee: MemberExpression[72,83]
              object: Identifier[72,79] name="console"
              property: Identifier[80,83] name="log"
            arguments: Identifier[84,85] name="e"
  body[3]: FunctionDeclaration[90,160]
    id: Identifier[99,104] name="check"
    params: Identifier[105,110] name="value"
    body: BlockStatement[112,160]
      body[0]: IfStatement[115,147]
        test: Identifier[119,124] name="value"
        consequent: ReturnStatement[126,147]
          argument: CallExpression[133,146]
            callee: Identifier[133,136] name="log"
            arguments[0]: Literal[137,138] value=0 raw="0"
            arguments[1]: Identifier[140,145] name="value"
      body[1]: ReturnStatement[149,158]
        argument: Literal[156,157] value=0 raw="0"
  body[4]: FunctionDeclaration[161,219]
    id: Identifier[170,173] name="run"
    params[0]: Identifier[174,178] name="item"
    params[1]: Identifier[180,183] name="key"
    params[2]: Identifier[185,186] name="e"
    body: BlockStatement[188,219]
      body: IfStatement[191,217]
        test: CallExpression[195,203]
          callee: Identifier[195,200] name="check"
          arguments: Identifier[201,202] name="e"
        consequent: BlockStatement[205,209]
        alternate: ExpressionStatement[215,217]
          expression: Literal[215,216] value=0 raw="0"
  body[5]: ExpressionStatement[220,242]
    expression: CallExpression[220,241]
      callee: Identifier[220,223] name="run"
      arguments[0]: Literal[224,225] value=0 raw="0"
      arguments[1]: Literal[227,228] value=0 raw="0"
      arguments[2]: CallExpression[230,240]
        callee: Identifier[230,237] name="nothing"
        arguments: Literal[238,239] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
var e = 1;
function nothing() {}
function log(value, unused) {
  unused, console.log(e);
}
function check(value) {
  if (value) return log(0, value);
  return 0;
}
function run(item, key, e) {
  if (check(e)) {} else 0;
}
run(0, 0, nothing(0));
```

## prints {"mode":"minify"}: code

```
var e=1;function nothing(){}function log(value,unused){unused,console.log(e)}function check(value){if(value)return log(0,value);return 0}function run(item,key,e){if(check(e)){}else 0}run(0,0,nothing(0));
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
!function(n,u,o){o&&function(){console.log(1)}()}(0,0,void 0);
```

## prints {"mode":"copy"}: code

```
var e = 1;
function nothing() {}
function log(value, unused) {
	unused, console.log(e);
}
function check(value) {
	if (value) return log(0, value);
	return 0;
}
function run(item, key, e) {
	if (check(e)) {
	} else 0;
}
run(0, 0, nothing(0));

```
