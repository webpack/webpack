## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] name[11,15] )[15,16] {[17,18] while[20,25] ([26,27] name[27,31] ([31,32] )[32,33] )[33,34] ;[34,35] }[36,37] )[37,38] ([38,39] function[39,47] name[48,51] ([51,52] )[52,53] {[54,55] name[57,64] .[64,65] name[65,68] ([68,69] typeof[69,75] name[76,79] )[79,80] ;[80,81] }[82,83] )[83,84] ;[84,85] name[86,89] name[90,95] =[96,97] num[98,99] ;[99,100] ([101,102] function[102,110] ([111,112] name[112,116] )[116,117] {[118,119] while[121,126] ([127,128] name[128,132] ([132,133] )[133,134] )[134,135] ;[135,136] }[137,138] )[138,139] ([139,140] function[140,148] ([149,150] )[150,151] {[152,153] return[155,161] ++/--[162,164] name[164,169] </>/<=/>=[170,171] num[172,173] ;[173,174] }[175,176] )[176,177] ;[177,178] name[179,186] .[186,187] name[187,190] ([190,191] name[191,196] )[196,197] ;[197,198] end=199
```

## parses: tree

```
Program[0,199] sourceType="module"
  body[0]: ExpressionStatement[0,85]
    expression: CallExpression[0,84]
      callee: FunctionExpression[1,37]
        params: Identifier[11,15] name="test"
        body: BlockStatement[17,37]
          body: WhileStatement[20,35]
            test: CallExpression[27,33]
              callee: Identifier[27,31] name="test"
            body: EmptyStatement[34,35]
      arguments: FunctionExpression[39,83]
        id: Identifier[48,51] name="run"
        body: BlockStatement[54,83]
          body: ExpressionStatement[57,81]
            expression: CallExpression[57,80]
              callee: MemberExpression[57,68]
                object: Identifier[57,64] name="console"
                property: Identifier[65,68] name="log"
              arguments: UnaryExpression[69,79] prefix operator="typeof"
                argument: Identifier[76,79] name="run"
  body[1]: VariableDeclaration[86,100] kind="let"
    declarations: VariableDeclarator[90,99]
      id: Identifier[90,95] name="count"
      init: Literal[98,99] value=0 raw="0"
  body[2]: ExpressionStatement[101,178]
    expression: CallExpression[101,177]
      callee: FunctionExpression[102,138]
        params: Identifier[112,116] name="test"
        body: BlockStatement[118,138]
          body: WhileStatement[121,136]
            test: CallExpression[128,134]
              callee: Identifier[128,132] name="test"
            body: EmptyStatement[135,136]
      arguments: FunctionExpression[140,176]
        body: BlockStatement[152,176]
          body: ReturnStatement[155,174]
            argument: BinaryExpression[162,173] operator="<"
              left: UpdateExpression[162,169] prefix operator="++"
                argument: Identifier[164,169] name="count"
              right: Literal[172,173] value=3 raw="3"
  body[3]: ExpressionStatement[179,198]
    expression: CallExpression[179,197]
      callee: MemberExpression[179,190]
        object: Identifier[179,186] name="console"
        property: Identifier[187,190] name="log"
      arguments: Identifier[191,196] name="count"
```

## prints {"mode":"beautify"}: code

```
(
  function (test) {
    while (test()) ;
  }
)(function run() {
  console.log(typeof run);
});
let count = 0;
(
  function (test) {
    while (test()) ;
  }
)(function () {
  return ++count < 3;
});
console.log(count);
```

## prints {"mode":"minify"}: code

```
(function(test){while(test());})(function run(){console.log(typeof run)});let count=0;(function(test){while(test());})(function(){return++count<3});console.log(count);
```

## prints {"mode":"minify","compress":{"defaults":false,"inline":true,"reduce_vars":true,"unused":true},"mangle":false}: code

```
!function run(){console.log(typeof run)}();let count=0;!function(test){for(;test(););}(function(){return++count<3});console.log(count);
```

## prints {"mode":"copy"}: code

```
(function (test) {
	while (test());
})(function run() {
	console.log(typeof run);
});
let count = 0;
(function (test) {
	while (test());
})(function () {
	return ++count < 3;
});
console.log(count);

```
