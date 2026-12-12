## tokenizes: tokens

```
comment[0,77|2,77|0,2]// comment[78,130|80,130|78,80]// const[131,136] name[137,142] =[143,144] ([145,146] name[146,147] ,[147,148] name[149,150] )[150,151] =>[152,154] name[155,156] +/-[157,158] string[159,162|160,161]="!" ;[162,163] const[164,169] name[170,174] =[175,176] function[177,185] ([186,187] name[187,188] ,[188,189] name[190,191] )[191,192] {[193,194] return[196,202] name[203,204] +/-[205,206] name[207,208] ;[208,209] }[210,211] ;[211,212] const[213,218] name[219,226] =[227,228] function[229,237] ([238,239] )[239,240] {[241,242] return[244,250] name[251,260] .[260,261] name[261,267] ;[267,268] }[269,270] ;[270,271] name[272,275] name[276,281] =[282,283] ([284,285] name[285,286] )[286,287] =>[288,290] name[291,292] *[293,294] num[295,296] ;[296,297] function[298,306] name[307,310] ([310,311] name[311,316] )[316,317] {[318,319] return[321,327] [[328,329] name[329,334] ([334,335] name[335,340] ,[340,341] num[342,343] ,[343,344] num[345,346] )[346,347] ,[347,348] name[349,353] ([353,354] name[354,359] ,[359,360] string[361,364|362,363]="b" ,[364,365] string[366,369|367,368]="c" )[369,370] ,[370,371] name[372,379] ([379,380] num[380,381] ,[381,382] num[383,384] )[384,385] ,[385,386] name[387,392] ([392,393] name[393,398] ,[398,399] num[400,401] )[401,402] ][402,403] ;[403,404] }[405,406] name[407,414] .[414,415] name[415,418] ([418,419] name[419,422] ([422,423] string[423,426|424,425]="x" )[426,427] )[427,428] ;[428,429] name[430,437] .[437,438] name[438,441] ([441,442] name[442,445] ([445,446] num[446,447] )[447,448] )[448,449] ;[449,450] end=451
```

## parses: tree

```
Program[0,451] sourceType="module"
  body[0]: VariableDeclaration[131,163] kind="const"
    declarations: VariableDeclarator[137,162]
      id: Identifier[137,142] name="first"
      init: ArrowFunctionExpression[145,162] expression
        params[0]: Identifier[146,147] name="a"
        params[1]: Identifier[149,150] name="b"
        body: BinaryExpression[155,162] operator="+"
          left: Identifier[155,156] name="a"
          right: Literal[159,162] value="!" raw="\"!\""
  body[1]: VariableDeclaration[164,212] kind="const"
    declarations: VariableDeclarator[170,211]
      id: Identifier[170,174] name="both"
      init: FunctionExpression[177,211]
        params[0]: Identifier[187,188] name="a"
        params[1]: Identifier[190,191] name="b"
        body: BlockStatement[193,211]
          body: ReturnStatement[196,209]
            argument: BinaryExpression[203,208] operator="+"
              left: Identifier[203,204] name="a"
              right: Identifier[207,208] name="b"
  body[2]: VariableDeclaration[213,271] kind="const"
    declarations: VariableDeclarator[219,270]
      id: Identifier[219,226] name="counted"
      init: FunctionExpression[229,270]
        body: BlockStatement[241,270]
          body: ReturnStatement[244,268]
            argument: MemberExpression[251,267]
              object: Identifier[251,260] name="arguments"
              property: Identifier[261,267] name="length"
  body[3]: VariableDeclaration[272,297] kind="let"
    declarations: VariableDeclarator[276,296]
      id: Identifier[276,281] name="local"
      init: ArrowFunctionExpression[284,296] expression
        params: Identifier[285,286] name="a"
        body: BinaryExpression[291,296] operator="*"
          left: Identifier[291,292] name="a"
          right: Literal[295,296] value=2 raw="2"
  body[4]: FunctionDeclaration[298,406]
    id: Identifier[307,310] name="run"
    params: Identifier[311,316] name="value"
    body: BlockStatement[318,406]
      body: ReturnStatement[321,404]
        argument: ArrayExpression[328,403]
          elements[0]: CallExpression[329,347]
            callee: Identifier[329,334] name="first"
            arguments[0]: Identifier[335,340] name="value"
            arguments[1]: Literal[342,343] value=2 raw="2"
            arguments[2]: Literal[345,346] value=3 raw="3"
          elements[1]: CallExpression[349,370]
            callee: Identifier[349,353] name="both"
            arguments[0]: Identifier[354,359] name="value"
            arguments[1]: Literal[361,364] value="b" raw="\"b\""
            arguments[2]: Literal[366,369] value="c" raw="\"c\""
          elements[2]: CallExpression[372,385]
            callee: Identifier[372,379] name="counted"
            arguments[0]: Literal[380,381] value=1 raw="1"
            arguments[1]: Literal[383,384] value=2 raw="2"
          elements[3]: CallExpression[387,402]
            callee: Identifier[387,392] name="local"
            arguments[0]: Identifier[393,398] name="value"
            arguments[1]: Literal[400,401] value=9 raw="9"
  body[5]: ExpressionStatement[407,429]
    expression: CallExpression[407,428]
      callee: MemberExpression[407,418]
        object: Identifier[407,414] name="console"
        property: Identifier[415,418] name="log"
      arguments: CallExpression[419,427]
        callee: Identifier[419,422] name="run"
        arguments: Literal[423,426] value="x" raw="\"x\""
  body[6]: ExpressionStatement[430,450]
    expression: CallExpression[430,449]
      callee: MemberExpression[430,441]
        object: Identifier[430,437] name="console"
        property: Identifier[438,441] name="log"
      arguments: CallExpression[442,448]
        callee: Identifier[442,445] name="run"
        arguments: Literal[446,447] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
const first = (a, b) => a + "!";
const both =
  function(a, b) {
    return a + b;
  };
const counted =
  function() {
    return arguments.length;
  };
let local = a => a * 2;
function run(value) {
  return [
    first(value, 2, 3),
    both(value, "b", "c"),
    counted(1, 2),
    local(value, 9)
  ];
}
console.log(run("x"));
console.log(run(1));
```

## prints {"mode":"minify"}: code

```
const first=(a,b)=>a+"!";const both=function(a,b){return a+b};const counted=function(){return arguments.length};let local=a=>a*2;function run(value){return[first(value,2,3),both(value,"b","c"),counted(1,2),local(value,9)]}console.log(run("x"));console.log(run(1));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
let counted=function(){return arguments.length};function run(value){return[(a=>a+"!")(value),value+"b",counted(1,2),value*2]}console.log(run("x")),console.log(run(1));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const first=(a,b)=>a+"!",both=function(a,b){return a+b},counted=function(){return arguments.length};let local=a=>a*2;function run(value){return[first(value),both(value,"b"),counted(1,2),local(value,9)]}console.log(run("x")),console.log(run(1));
```

## prints {"mode":"copy"}: code

```
// A call of a function a `let` or `const` nothing writes is set to drops the
// pure arguments trailing what its parameters read.
const first = (a, b) => a + "!";
const both = function (a, b) {
	return a + b;
};
const counted = function () {
	return arguments.length;
};
let local = (a) => a * 2;
function run(value) {
	return [first(value, 2, 3), both(value, "b", "c"), counted(1, 2), local(value, 9)];
}
console.log(run("x"));
console.log(run(1));

```
