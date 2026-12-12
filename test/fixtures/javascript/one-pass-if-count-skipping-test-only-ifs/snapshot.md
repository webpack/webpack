## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] num[10,11] ;[11,12] var[13,16] name[17,20] =[21,22] [[23,24] ][24,25] ;[25,26] function[27,35] name[36,39] ([39,40] )[40,41] {[42,43] name[45,48] .[48,49] name[49,53] ([53,54] string[54,59|55,58]="bar" )[59,60] ;[60,61] }[62,63] function[64,72] name[73,78] ([78,79] )[79,80] {[81,82] name[84,87] .[87,88] name[88,92] ([92,93] string[93,100|94,99]="check" )[100,101] ;[101,102] return[104,110] name[111,114] ;[114,115] }[116,117] if[118,120] ([121,122] name[122,125] )[125,126] name[127,130] ([130,131] )[131,132] ;[132,133] if[134,136] ([137,138] !/~[138,139] name[139,142] )[142,143] ;[143,144] else[145,149] name[150,153] ([153,154] )[154,155] ;[155,156] if[157,159] ([160,161] name[161,164] )[164,165] ;[165,166] else[167,171] name[172,175] ([175,176] )[176,177] ;[177,178] if[179,181] ([182,183] name[183,188] ([188,189] )[189,190] )[190,191] ;[191,192] else[193,197] ;[197,198] name[199,206] .[206,207] name[207,210] ([210,211] name[211,214] .[214,215] name[215,219] ([219,220] )[220,221] )[221,222] ;[222,223] end=224
```

## parses: tree

```
Program[0,224] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="var"
    declarations: VariableDeclarator[4,11]
      id: Identifier[4,7] name="foo"
      init: Literal[10,11] value=1 raw="1"
  body[1]: VariableDeclaration[13,26] kind="var"
    declarations: VariableDeclarator[17,25]
      id: Identifier[17,20] name="log"
      init: ArrayExpression[23,25]
  body[2]: FunctionDeclaration[27,63]
    id: Identifier[36,39] name="bar"
    body: BlockStatement[42,63]
      body: ExpressionStatement[45,61]
        expression: CallExpression[45,60]
          callee: MemberExpression[45,53]
            object: Identifier[45,48] name="log"
            property: Identifier[49,53] name="push"
          arguments: Literal[54,59] value="bar" raw="\"bar\""
  body[3]: FunctionDeclaration[64,117]
    id: Identifier[73,78] name="check"
    body: BlockStatement[81,117]
      body[0]: ExpressionStatement[84,102]
        expression: CallExpression[84,101]
          callee: MemberExpression[84,92]
            object: Identifier[84,87] name="log"
            property: Identifier[88,92] name="push"
          arguments: Literal[93,100] value="check" raw="\"check\""
      body[1]: ReturnStatement[104,115]
        argument: Identifier[111,114] name="foo"
  body[4]: IfStatement[118,133]
    test: Identifier[122,125] name="foo"
    consequent: ExpressionStatement[127,133]
      expression: CallExpression[127,132]
        callee: Identifier[127,130] name="bar"
  body[5]: IfStatement[134,156]
    test: UnaryExpression[138,142] prefix operator="!"
      argument: Identifier[139,142] name="foo"
    consequent: EmptyStatement[143,144]
    alternate: ExpressionStatement[150,156]
      expression: CallExpression[150,155]
        callee: Identifier[150,153] name="bar"
  body[6]: IfStatement[157,178]
    test: Identifier[161,164] name="foo"
    consequent: EmptyStatement[165,166]
    alternate: ExpressionStatement[172,178]
      expression: CallExpression[172,177]
        callee: Identifier[172,175] name="bar"
  body[7]: IfStatement[179,198]
    test: CallExpression[183,190]
      callee: Identifier[183,188] name="check"
    consequent: EmptyStatement[191,192]
    alternate: EmptyStatement[197,198]
  body[8]: ExpressionStatement[199,223]
    expression: CallExpression[199,222]
      callee: MemberExpression[199,210]
        object: Identifier[199,206] name="console"
        property: Identifier[207,210] name="log"
      arguments: CallExpression[211,221]
        callee: MemberExpression[211,219]
          object: Identifier[211,214] name="log"
          property: Identifier[215,219] name="join"
```

## prints {"mode":"beautify"}: code

```
var foo = 1;
var log = [];
function bar() {
  log.push("bar");
}
function check() {
  log.push("check");
  return foo;
}
if (foo) bar();
if (!foo) ; else bar();
if (foo) ; else bar();
if (check()) ; else ;
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var foo=1;var log=[];function bar(){log.push("bar")}function check(){log.push("check");return foo}if(foo)bar();if(!foo);else bar();if(foo);else bar();if(check());else;console.log(log.join());
```

## prints {"mode":"minify","compress":{"defaults":false,"conditionals":true},"mangle":false}: code

```
var foo=1,log=[];function bar(){log.push("bar")}function check(){log.push("check");return foo}foo&&bar();foo&&bar();foo||bar();check();console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var foo = 1;
var log = [];
function bar() {
	log.push("bar");
}
function check() {
	log.push("check");
	return foo;
}
if (foo) bar();
if (!foo);
else bar();
if (foo);
else bar();
if (check());
else;
console.log(log.join());

```
