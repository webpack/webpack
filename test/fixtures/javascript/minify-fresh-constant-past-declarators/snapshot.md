## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,29] ([29,30] name[30,37] )[37,38] {[39,40] name[42,45] .[45,46] name[46,50] ([50,51] name[51,55] .[55,56] name[56,65] ([65,66] name[66,73] )[73,74] )[74,75] ;[75,76] return[78,84] name[85,92] ;[92,93] }[94,95] comment[96,165|98,165|96,98]// function[166,174] name[175,185] ([185,186] )[186,187] {[188,189] var[191,194] name[195,205] =[206,207] {[208,209] name[210,213] :[213,214] string[215,224|216,223]="numeric" }[225,226] ,[226,227] name[230,242] =[243,244] {[245,246] name[247,252] :[252,253] string[254,260|255,259]="long" }[261,262] ,[262,263] name[266,269] =[270,271] name[272,278] ([278,279] name[279,289] )[289,290] ,[290,291] name[294,299] =[300,301] name[302,308] ([308,309] name[309,321] )[321,322] ;[322,323] return[325,331] [[332,333] name[333,336] ,[336,337] name[338,343] ][343,344] ;[344,345] }[346,347] comment[348,407|350,407|348,350]// function[408,416] name[417,421] ([421,422] name[422,427] )[427,428] {[429,430] var[432,435] name[436,442] =[443,444] {[445,446] name[447,451] :[451,452] string[453,462|454,461]="numeric" }[463,464] ,[464,465] name[468,473] =[474,475] {[476,477] name[478,483] :[483,484] name[485,490] }[491,492] ,[492,493] name[496,501] =[502,503] name[504,510] ([510,511] name[511,517] )[517,518] ,[518,519] name[522,528] =[529,530] name[531,537] ([537,538] name[538,544] )[544,545] ,[545,546] name[549,554] =[555,556] name[557,563] ([563,564] name[564,569] )[569,570] ;[570,571] return[573,579] name[580,585] ==/!=/===/!==[586,589] name[590,596] &&[597,599] name[600,605] .[605,606] name[606,611] ==/!=/===/!==[612,615] name[616,621] ;[621,622] }[623,624] name[625,632] .[632,633] name[633,636] ([636,637] name[637,647] ([647,648] )[648,649] .[649,650] name[650,656] ,[656,657] name[658,662] ([662,663] num[663,664] )[664,665] ,[665,666] name[667,670] .[670,671] name[671,675] ([675,676] )[676,677] )[677,678] ;[678,679] end=680
```

## parses: tree

```
Program[0,680] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,95]
    id: Identifier[23,29] name="format"
    params: Identifier[30,37] name="options"
    body: BlockStatement[39,95]
      body[0]: ExpressionStatement[42,76]
        expression: CallExpression[42,75]
          callee: MemberExpression[42,50]
            object: Identifier[42,45] name="log"
            property: Identifier[46,50] name="push"
          arguments: CallExpression[51,74]
            callee: MemberExpression[51,65]
              object: Identifier[51,55] name="JSON"
              property: Identifier[56,65] name="stringify"
            arguments: Identifier[66,73] name="options"
      body[1]: ReturnStatement[78,93]
        argument: Identifier[85,92] name="options"
  body[2]: FunctionDeclaration[166,347]
    id: Identifier[175,185] name="formatters"
    body: BlockStatement[188,347]
      body[0]: VariableDeclaration[191,323] kind="var"
        declarations[0]: VariableDeclarator[195,226]
          id: Identifier[195,205] name="dayOptions"
          init: ObjectExpression[208,226]
            properties: Property[210,224] kind="init"
              key: Identifier[210,213] name="day"
              value: Literal[215,224] value="numeric" raw="\"numeric\""
        declarations[1]: VariableDeclarator[230,262]
          id: Identifier[230,242] name="monthOptions"
          init: ObjectExpression[245,262]
            properties: Property[247,260] kind="init"
              key: Identifier[247,252] name="month"
              value: Literal[254,260] value="long" raw="\"long\""
        declarations[2]: VariableDeclarator[266,290]
          id: Identifier[266,269] name="day"
          init: CallExpression[272,290]
            callee: Identifier[272,278] name="format"
            arguments: Identifier[279,289] name="dayOptions"
        declarations[3]: VariableDeclarator[294,322]
          id: Identifier[294,299] name="month"
          init: CallExpression[302,322]
            callee: Identifier[302,308] name="format"
            arguments: Identifier[309,321] name="monthOptions"
      body[1]: ReturnStatement[325,345]
        argument: ArrayExpression[332,344]
          elements[0]: Identifier[333,336] name="day"
          elements[1]: Identifier[338,343] name="month"
  body[3]: FunctionDeclaration[408,624]
    id: Identifier[417,421] name="kept"
    params: Identifier[422,427] name="value"
    body: BlockStatement[429,624]
      body[0]: VariableDeclaration[432,571] kind="var"
        declarations[0]: VariableDeclarator[436,464]
          id: Identifier[436,442] name="shared"
          init: ObjectExpression[445,464]
            properties: Property[447,462] kind="init"
              key: Identifier[447,451] name="year"
              value: Literal[453,462] value="numeric" raw="\"numeric\""
        declarations[1]: VariableDeclarator[468,492]
          id: Identifier[468,473] name="other"
          init: ObjectExpression[476,492]
            properties: Property[478,490] kind="init"
              key: Identifier[478,483] name="value"
              value: Identifier[485,490] name="value"
        declarations[2]: VariableDeclarator[496,518]
          id: Identifier[496,501] name="first"
          init: CallExpression[504,518]
            callee: Identifier[504,510] name="format"
            arguments: Identifier[511,517] name="shared"
        declarations[3]: VariableDeclarator[522,545]
          id: Identifier[522,528] name="second"
          init: CallExpression[531,545]
            callee: Identifier[531,537] name="format"
            arguments: Identifier[538,544] name="shared"
        declarations[4]: VariableDeclarator[549,570]
          id: Identifier[549,554] name="third"
          init: CallExpression[557,570]
            callee: Identifier[557,563] name="format"
            arguments: Identifier[564,569] name="other"
      body[1]: ReturnStatement[573,622]
        argument: LogicalExpression[580,621] operator="&&"
          left: BinaryExpression[580,596] operator="==="
            left: Identifier[580,585] name="first"
            right: Identifier[590,596] name="second"
          right: BinaryExpression[600,621] operator="==="
            left: MemberExpression[600,611]
              object: Identifier[600,605] name="third"
              property: Identifier[606,611] name="value"
            right: Identifier[616,621] name="value"
  body[4]: ExpressionStatement[625,679]
    expression: CallExpression[625,678]
      callee: MemberExpression[625,636]
        object: Identifier[625,632] name="console"
        property: Identifier[633,636] name="log"
      arguments[0]: MemberExpression[637,656]
        object: CallExpression[637,649]
          callee: Identifier[637,647] name="formatters"
        property: Identifier[650,656] name="length"
      arguments[1]: CallExpression[658,665]
        callee: Identifier[658,662] name="kept"
        arguments: Literal[663,664] value=1 raw="1"
      arguments[2]: CallExpression[667,677]
        callee: MemberExpression[667,675]
          object: Identifier[667,670] name="log"
          property: Identifier[671,675] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function format(options) {
  log.push(JSON.stringify(options));
  return options;
}
function formatters() {
  var dayOptions = { day: "numeric" },
  monthOptions = { month: "long" },
  day = format(dayOptions),
  month = format(monthOptions);
  return [day, month];
}
function kept(value) {
  var shared = { year: "numeric" },
  other = { value: value },
  first = format(shared),
  second = format(shared),
  third = format(other);
  return first === second && third.value === value;
}
console.log(formatters().length, kept(1), log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function format(options){log.push(JSON.stringify(options));return options}function formatters(){var dayOptions={day:"numeric"},monthOptions={month:"long"},day=format(dayOptions),month=format(monthOptions);return[day,month]}function kept(value){var shared={year:"numeric"},other={value:value},first=format(shared),second=format(shared),third=format(other);return first===second&&third.value===value}console.log(formatters().length,kept(1),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function format(options){return log.push(JSON.stringify(options)),options}function formatters(){return[format({day:"numeric"}),format({month:"long"})]}function kept(value){var shared={year:"numeric"},first=format(shared),second=format(shared),third=format({value:value});return first===second&&third.value===value}console.log(formatters().length,kept(1),log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function format(options){return log.push(JSON.stringify(options)),options}function formatters(){return[format({day:`numeric`}),format({month:`long`})]}function kept(value){var shared={year:`numeric`},first=format(shared),second=format(shared),third=format({value});return first===second&&third.value===value}console.log(formatters().length,kept(1),log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function format(options) {
	log.push(JSON.stringify(options));
	return options;
}
// Each object of constants moves into its one read, past the others.
function formatters() {
	var dayOptions = { day: "numeric" },
		monthOptions = { month: "long" },
		day = format(dayOptions),
		month = format(monthOptions);
	return [day, month];
}
// Read twice, or by a value that is no constant, it stays.
function kept(value) {
	var shared = { year: "numeric" },
		other = { value: value },
		first = format(shared),
		second = format(shared),
		third = format(other);
	return first === second && third.value === value;
}
console.log(formatters().length, kept(1), log.join());

```
