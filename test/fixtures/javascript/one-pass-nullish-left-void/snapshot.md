## tokenizes: tokens

```
comment[0,73|2,73|0,2]// var[74,77] name[78,85] =[86,87] {[88,89] name[90,95] :[95,96] num[97,98] }[99,100] ;[100,101] function[102,110] name[111,114] ([114,115] name[115,120] )[120,121] {[122,123] name[125,132] .[132,133] name[133,136] ([136,137] name[137,142] )[142,143] ;[143,144] return[146,152] name[153,158] ;[158,159] }[160,161] function[162,170] name[171,175] ([175,176] name[176,181] )[181,182] {[183,184] return[186,192] ([193,194] name[194,197] ([197,198] string[198,205|199,204]="first" )[205,206] ,[206,207] void[208,212] name[213,218] )[218,219] ??[220,222] name[223,226] ([226,227] string[227,237|228,236]="fallback" )[237,238] ;[238,239] }[240,241] function[242,250] name[251,257] ([257,258] )[258,259] {[260,261] return[263,269] ([270,271] name[271,274] ([274,275] string[275,283|276,282]="member" )[283,284] ,[284,285] void[286,290] name[291,298] .[298,299] name[299,304] )[304,305] ??[306,308] num[309,310] ;[310,311] }[312,313] function[314,322] name[323,327] ([327,328] )[328,329] {[330,331] return[333,339] ([340,341] name[341,344] ([344,345] string[345,351|346,350]="zero" )[351,352] ,[352,353] void[354,358] num[359,360] )[360,361] ??[362,364] num[365,366] ;[366,367] }[368,369] comment[370,427|372,427|370,372]// function[428,436] name[437,443] ([443,444] )[444,445] {[446,447] return[449,455] ([456,457] name[457,460] ([460,461] string[461,469|462,468]="called" )[469,470] ,[470,471] void[472,476] name[477,480] ([480,481] string[481,488|482,487]="inner" )[488,489] )[489,490] ??[491,493] num[494,495] ;[495,496] }[497,498] name[499,506] .[506,507] name[507,510] ([510,511] name[511,515] ([515,516] num[516,517] )[517,518] ,[518,519] name[520,526] ([526,527] )[527,528] ,[528,529] name[530,534] ([534,535] )[535,536] ,[536,537] name[538,544] ([544,545] )[545,546] )[546,547] ;[547,548] end=549
```

## parses: tree

```
Program[0,549] sourceType="module"
  body[0]: VariableDeclaration[74,101] kind="var"
    declarations: VariableDeclarator[78,100]
      id: Identifier[78,85] name="counter"
      init: ObjectExpression[88,100]
        properties: Property[90,98] kind="init"
          key: Identifier[90,95] name="value"
          value: Literal[97,98] value=0 raw="0"
  body[1]: FunctionDeclaration[102,161]
    id: Identifier[111,114] name="run"
    params: Identifier[115,120] name="label"
    body: BlockStatement[122,161]
      body[0]: ExpressionStatement[125,144]
        expression: CallExpression[125,143]
          callee: MemberExpression[125,136]
            object: Identifier[125,132] name="console"
            property: Identifier[133,136] name="log"
          arguments: Identifier[137,142] name="label"
      body[1]: ReturnStatement[146,159]
        argument: Identifier[153,158] name="label"
  body[2]: FunctionDeclaration[162,241]
    id: Identifier[171,175] name="pick"
    params: Identifier[176,181] name="value"
    body: BlockStatement[183,241]
      body: ReturnStatement[186,239]
        argument: LogicalExpression[193,238] operator="??"
          left: SequenceExpression[194,218]
            expressions[0]: CallExpression[194,206]
              callee: Identifier[194,197] name="run"
              arguments: Literal[198,205] value="first" raw="\"first\""
            expressions[1]: UnaryExpression[208,218] prefix operator="void"
              argument: Identifier[213,218] name="value"
          right: CallExpression[223,238]
            callee: Identifier[223,226] name="run"
            arguments: Literal[227,237] value="fallback" raw="\"fallback\""
  body[3]: FunctionDeclaration[242,313]
    id: Identifier[251,257] name="member"
    body: BlockStatement[260,313]
      body: ReturnStatement[263,311]
        argument: LogicalExpression[270,310] operator="??"
          left: SequenceExpression[271,304]
            expressions[0]: CallExpression[271,284]
              callee: Identifier[271,274] name="run"
              arguments: Literal[275,283] value="member" raw="\"member\""
            expressions[1]: UnaryExpression[286,304] prefix operator="void"
              argument: MemberExpression[291,304]
                object: Identifier[291,298] name="counter"
                property: Identifier[299,304] name="value"
          right: Literal[309,310] value=2 raw="2"
  body[4]: FunctionDeclaration[314,369]
    id: Identifier[323,327] name="zero"
    body: BlockStatement[330,369]
      body: ReturnStatement[333,367]
        argument: LogicalExpression[340,366] operator="??"
          left: SequenceExpression[341,360]
            expressions[0]: CallExpression[341,352]
              callee: Identifier[341,344] name="run"
              arguments: Literal[345,351] value="zero" raw="\"zero\""
            expressions[1]: UnaryExpression[354,360] prefix operator="void"
              argument: Literal[359,360] value=0 raw="0"
          right: Literal[365,366] value=3 raw="3"
  body[5]: FunctionDeclaration[428,498]
    id: Identifier[437,443] name="called"
    body: BlockStatement[446,498]
      body: ReturnStatement[449,496]
        argument: LogicalExpression[456,495] operator="??"
          left: SequenceExpression[457,489]
            expressions[0]: CallExpression[457,470]
              callee: Identifier[457,460] name="run"
              arguments: Literal[461,469] value="called" raw="\"called\""
            expressions[1]: UnaryExpression[472,489] prefix operator="void"
              argument: CallExpression[477,489]
                callee: Identifier[477,480] name="run"
                arguments: Literal[481,488] value="inner" raw="\"inner\""
          right: Literal[494,495] value=4 raw="4"
  body[6]: ExpressionStatement[499,548]
    expression: CallExpression[499,547]
      callee: MemberExpression[499,510]
        object: Identifier[499,506] name="console"
        property: Identifier[507,510] name="log"
      arguments[0]: CallExpression[511,518]
        callee: Identifier[511,515] name="pick"
        arguments: Literal[516,517] value=1 raw="1"
      arguments[1]: CallExpression[520,528]
        callee: Identifier[520,526] name="member"
      arguments[2]: CallExpression[530,536]
        callee: Identifier[530,534] name="zero"
      arguments[3]: CallExpression[538,546]
        callee: Identifier[538,544] name="called"
```

## prints {"mode":"beautify"}: code

```
var counter = { value: 0 };
function run(label) {
  console.log(label);
  return label;
}
function pick(value) {
  return (run("first"), void value) ?? run("fallback");
}
function member() {
  return (run("member"), void counter.value) ?? 2;
}
function zero() {
  return (run("zero"), void 0) ?? 3;
}
function called() {
  return (run("called"), void run("inner")) ?? 4;
}
console.log(pick(1), member(), zero(), called());
```

## prints {"mode":"minify"}: code

```
var counter={value:0};function run(label){console.log(label);return label}function pick(value){return(run("first"),void value)??run("fallback")}function member(){return(run("member"),void counter.value)??2}function zero(){return(run("zero"),void 0)??3}function called(){return(run("called"),void run("inner"))??4}console.log(pick(1),member(),zero(),called());
```

## prints {"mode":"minify","compress":{"builtinsEcma":2020},"mangle":false}: code

```
var counter={value:0};function run(label){return console.log(label),label}function pick(value){return run("first"),run("fallback")}function member(){return run("member"),counter.value,2}function zero(){return run("zero"),3}function called(){return run("called"),void run("inner"),4}console.log(pick(1),member(),zero(),called());
```

## prints {"mode":"minify","compress":{"builtinsEcma":2020}}: code

```
var counter={value:0};function run(e){return console.log(e),e}function pick(e){return run("first"),run("fallback")}function member(){return run("member"),counter.value,2}function zero(){return run("zero"),3}function called(){return run("called"),void run("inner"),4}console.log(pick(1),member(),zero(),called());
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false}: code

```
var counter={value:0};function run(label){return console.log(label),label}function pick(value){return run("first"),run("fallback")}function member(){return run("member"),counter.value,2}function zero(){return run("zero"),3}function called(){return run("called"),void run("inner"),4}console.log(pick(1),member(),zero(),called());
```

## prints {"mode":"copy"}: code

```
// `(y, void z) ?? 1` is `(y, z, 1)`: the `void` the left ends with goes.
var counter = { value: 0 };
function run(label) {
	console.log(label);
	return label;
}
function pick(value) {
	return (run("first"), void value) ?? run("fallback");
}
function member() {
	return (run("member"), void counter.value) ?? 2;
}
function zero() {
	return (run("zero"), void 0) ?? 3;
}
// A call or a parenthesized value after `void` keeps it.
function called() {
	return (run("called"), void run("inner")) ?? 4;
}
console.log(pick(1), member(), zero(), called());

```
