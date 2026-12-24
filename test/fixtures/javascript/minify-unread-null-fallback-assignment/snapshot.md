## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,17] )[17,18] {[19,20] name[22,29] .[29,30] name[30,33] ([33,34] name[34,38] )[38,39] ;[39,40] return[42,48] name[49,53] ;[53,54] }[55,56] function[57,65] name[66,74] ([74,75] name[75,80] )[80,81] {[82,83] name[85,90] ==/!=/===/!==[91,93] null[94,98] ?[99,100] name[101,106] :[107,108] ([109,110] name[110,115] =[116,117] name[118,121] ([121,122] string[122,125|123,124]="a" )[125,126] )[126,127] ;[127,128] name[130,137] .[137,138] name[138,141] ([141,142] name[142,147] )[147,148] ;[148,149] }[150,151] function[152,160] name[161,167] ([167,168] name[168,173] ,[173,174] name[175,180] )[180,181] {[182,183] name[185,190] ==/!=/===/!==[191,193] null[194,198] ?[199,200] name[201,206] :[207,208] name[209,214] ?[215,216] name[217,220] ([220,221] string[221,224|222,223]="b" )[224,225] :[226,227] name[228,231] ([231,232] string[232,235|233,234]="c" )[235,236] ;[236,237] }[238,239] name[240,248] ([248,249] )[249,250] ;[250,251] name[252,260] ([260,261] num[261,262] )[262,263] ;[263,264] name[265,271] ([271,272] null[272,276] ,[276,277] num[278,279] )[279,280] ;[280,281] name[282,288] ([288,289] void[289,293] num[294,295] ,[295,296] num[297,298] )[298,299] ;[299,300] name[301,307] ([307,308] num[308,309] )[309,310] ;[310,311] end=312
```

## parses: tree

```
Program[0,312] sourceType="module"
  body[0]: FunctionDeclaration[0,56]
    id: Identifier[9,12] name="get"
    params: Identifier[13,17] name="name"
    body: BlockStatement[19,56]
      body[0]: ExpressionStatement[22,40]
        expression: CallExpression[22,39]
          callee: MemberExpression[22,33]
            object: Identifier[22,29] name="console"
            property: Identifier[30,33] name="log"
          arguments: Identifier[34,38] name="name"
      body[1]: ReturnStatement[42,54]
        argument: Identifier[49,53] name="name"
  body[1]: FunctionDeclaration[57,151]
    id: Identifier[66,74] name="assigned"
    params: Identifier[75,80] name="value"
    body: BlockStatement[82,151]
      body[0]: ExpressionStatement[85,128]
        expression: ConditionalExpression[85,127]
          test: BinaryExpression[85,98] operator="!="
            left: Identifier[85,90] name="value"
            right: Literal[94,98] raw="null"
          consequent: Identifier[101,106] name="value"
          alternate: AssignmentExpression[110,126] operator="="
            left: Identifier[110,115] name="value"
            right: CallExpression[118,126]
              callee: Identifier[118,121] name="get"
              arguments: Literal[122,125] value="a" raw="\"a\""
      body[1]: ExpressionStatement[130,149]
        expression: CallExpression[130,148]
          callee: MemberExpression[130,141]
            object: Identifier[130,137] name="console"
            property: Identifier[138,141] name="log"
          arguments: Identifier[142,147] name="value"
  body[2]: FunctionDeclaration[152,239]
    id: Identifier[161,167] name="chosen"
    params[0]: Identifier[168,173] name="value"
    params[1]: Identifier[175,180] name="other"
    body: BlockStatement[182,239]
      body: ExpressionStatement[185,237]
        expression: ConditionalExpression[185,236]
          test: BinaryExpression[185,198] operator="!="
            left: Identifier[185,190] name="value"
            right: Literal[194,198] raw="null"
          consequent: Identifier[201,206] name="value"
          alternate: ConditionalExpression[209,236]
            test: Identifier[209,214] name="other"
            consequent: CallExpression[217,225]
              callee: Identifier[217,220] name="get"
              arguments: Literal[221,224] value="b" raw="\"b\""
            alternate: CallExpression[228,236]
              callee: Identifier[228,231] name="get"
              arguments: Literal[232,235] value="c" raw="\"c\""
  body[3]: ExpressionStatement[240,251]
    expression: CallExpression[240,250]
      callee: Identifier[240,248] name="assigned"
  body[4]: ExpressionStatement[252,264]
    expression: CallExpression[252,263]
      callee: Identifier[252,260] name="assigned"
      arguments: Literal[261,262] value=1 raw="1"
  body[5]: ExpressionStatement[265,281]
    expression: CallExpression[265,280]
      callee: Identifier[265,271] name="chosen"
      arguments[0]: Literal[272,276] raw="null"
      arguments[1]: Literal[278,279] value=1 raw="1"
  body[6]: ExpressionStatement[282,300]
    expression: CallExpression[282,299]
      callee: Identifier[282,288] name="chosen"
      arguments[0]: UnaryExpression[289,295] prefix operator="void"
        argument: Literal[294,295] value=0 raw="0"
      arguments[1]: Literal[297,298] value=0 raw="0"
  body[7]: ExpressionStatement[301,311]
    expression: CallExpression[301,310]
      callee: Identifier[301,307] name="chosen"
      arguments: Literal[308,309] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function get(name) {
  console.log(name);
  return name;
}
function assigned(value) {
  value != null ? value : value = get("a");
  console.log(value);
}
function chosen(value, other) {
  value != null ? value : other ? get("b") : get("c");
}
assigned();
assigned(1);
chosen(null, 1);
chosen(void 0, 0);
chosen(2);
```

## prints {"mode":"minify"}: code

```
function get(name){console.log(name);return name}function assigned(value){value!=null?value:value=get("a");console.log(value)}function chosen(value,other){value!=null?value:other?get("b"):get("c")}assigned();assigned(1);chosen(null,1);chosen(void 0,0);chosen(2);
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function get(name){return console.log(name),name}function assigned(value){value??(value=get(`a`)),console.log(value)}function chosen(value,other){value??(get(other?`b`:`c`))}assigned(),assigned(1),chosen(null,1),chosen(void 0,0),chosen(2);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"ecma":2020}: code

```
function get(n){return console.log(n),n}function assigned(n){n??(n=get(`a`)),console.log(n)}function chosen(n,e){n??(get(e?`b`:`c`))}assigned(),assigned(1),chosen(null,1),chosen(void 0,0),chosen(2);
```

## prints {"mode":"copy"}: code

```
function get(name) {
	console.log(name);
	return name;
}
function assigned(value) {
	value != null ? value : (value = get("a"));
	console.log(value);
}
function chosen(value, other) {
	value != null ? value : other ? get("b") : get("c");
}
assigned();
assigned(1);
chosen(null, 1);
chosen(void 0, 0);
chosen(2);

```
