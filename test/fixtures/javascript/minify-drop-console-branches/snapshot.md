## tokenizes: tokens

```
comment[0,50|2,50|0,2]// export[51,57] function[58,66] name[67,75] ([75,76] name[76,77] ,[77,78] name[79,80] ,[80,81] name[82,85] )[85,86] {[87,88] if[90,92] ([93,94] name[94,95] )[95,96] if[97,99] ([100,101] name[101,102] ([102,103] )[103,104] )[104,105] name[106,113] .[113,114] name[114,117] ([117,118] string[118,126|119,125]="nested" )[126,127] ;[127,128] if[130,132] ([133,134] name[134,135] )[135,136] name[137,140] ([140,141] num[141,142] )[142,143] ;[143,144] else[146,150] if[151,153] ([154,155] name[155,156] ([156,157] )[157,158] )[158,159] name[160,167] .[167,168] name[168,171] ([171,172] string[172,181|173,180]="else if" )[181,182] ;[182,183] if[185,187] ([188,189] name[189,190] )[190,191] name[192,199] .[199,200] name[200,203] ([203,204] string[204,215|205,214]="kept else" )[215,216] ;[216,217] else[219,223] name[224,227] ([227,228] num[228,229] )[229,230] ;[230,231] if[233,235] ([236,237] name[237,238] ([238,239] )[239,240] )[240,241] name[242,249] .[249,250] name[250,253] ([253,254] name[254,257] ([257,258] num[258,259] )[259,260] )[260,261] ;[261,262] else[264,268] name[269,276] .[276,277] name[277,280] ([280,281] string[281,287|282,286]="both" )[287,288] ;[288,289] }[290,291] comment[292,348|294,348|292,294]// export[349,355] function[356,364] name[365,370] ([370,371] name[371,374] )[374,375] {[376,377] function[379,387] name[388,391] ([391,392] name[392,397] )[397,398] {[399,400] name[403,410] .[410,411] name[411,414] ([414,415] name[415,420] )[420,421] ;[421,422] }[424,425] const[427,432] name[433,438] =[439,440] ([441,442] name[442,445] ([445,446] string[446,453|447,452]="first" )[453,454] ,[454,455] name[456,459] ([459,460] num[460,461] )[461,462] )[462,463] ;[463,464] name[466,469] ([469,470] num[470,471] )[471,472] ,[472,473] name[474,477] ([477,478] string[478,486|479,485]="second" )[486,487] ,[487,488] name[489,492] ([492,493] num[493,494] )[494,495] ,[495,496] name[497,500] ([500,501] string[501,508|502,507]="third" )[508,509] ;[509,510] return[512,518] name[519,524] ;[524,525] }[526,527] export[528,534] function[535,543] name[544,553] ([553,554] name[554,555] ,[555,556] name[557,560] )[560,561] {[562,563] if[565,567] ([568,569] name[569,570] )[570,571] name[572,575] ([575,576] num[576,577] )[577,578] ;[578,579] else[581,585] comment[586,597|588,595|586,588]/* name[598,605] .[605,606] name[606,609] ([609,610] string[610,621|611,620]="commented" )[621,622] ;[622,623] }[624,625] end=626
```

## parses: tree

```
Program[0,626] sourceType="module"
  body[0]: ExportNamedDeclaration[51,291]
    declaration: FunctionDeclaration[58,291]
      id: Identifier[67,75] name="branches"
      params[0]: Identifier[76,77] name="a"
      params[1]: Identifier[79,80] name="b"
      params[2]: Identifier[82,85] name="run"
      body: BlockStatement[87,291]
        body[0]: IfStatement[90,128]
          test: Identifier[94,95] name="a"
          consequent: IfStatement[97,128]
            test: CallExpression[101,104]
              callee: Identifier[101,102] name="b"
            consequent: ExpressionStatement[106,128]
              expression: CallExpression[106,127]
                callee: MemberExpression[106,117]
                  object: Identifier[106,113] name="console"
                  property: Identifier[114,117] name="log"
                arguments: Literal[118,126] value="nested" raw="\"nested\""
        body[1]: IfStatement[130,183]
          test: Identifier[134,135] name="a"
          consequent: ExpressionStatement[137,144]
            expression: CallExpression[137,143]
              callee: Identifier[137,140] name="run"
              arguments: Literal[141,142] value=1 raw="1"
          alternate: IfStatement[151,183]
            test: CallExpression[155,158]
              callee: Identifier[155,156] name="b"
            consequent: ExpressionStatement[160,183]
              expression: CallExpression[160,182]
                callee: MemberExpression[160,171]
                  object: Identifier[160,167] name="console"
                  property: Identifier[168,171] name="log"
                arguments: Literal[172,181] value="else if" raw="\"else if\""
        body[2]: IfStatement[185,231]
          test: Identifier[189,190] name="a"
          consequent: ExpressionStatement[192,217]
            expression: CallExpression[192,216]
              callee: MemberExpression[192,203]
                object: Identifier[192,199] name="console"
                property: Identifier[200,203] name="log"
              arguments: Literal[204,215] value="kept else" raw="\"kept else\""
          alternate: ExpressionStatement[224,231]
            expression: CallExpression[224,230]
              callee: Identifier[224,227] name="run"
              arguments: Literal[228,229] value=2 raw="2"
        body[3]: IfStatement[233,289]
          test: CallExpression[237,240]
            callee: Identifier[237,238] name="b"
          consequent: ExpressionStatement[242,262]
            expression: CallExpression[242,261]
              callee: MemberExpression[242,253]
                object: Identifier[242,249] name="console"
                property: Identifier[250,253] name="log"
              arguments: CallExpression[254,260]
                callee: Identifier[254,257] name="run"
                arguments: Literal[258,259] value=3 raw="3"
          alternate: ExpressionStatement[269,289]
            expression: CallExpression[269,288]
              callee: MemberExpression[269,280]
                object: Identifier[269,276] name="console"
                property: Identifier[277,280] name="log"
              arguments: Literal[281,287] value="both" raw="\"both\""
  body[1]: ExportNamedDeclaration[349,527]
    declaration: FunctionDeclaration[356,527]
      id: Identifier[365,370] name="calls"
      params: Identifier[371,374] name="run"
      body: BlockStatement[376,527]
        body[0]: FunctionDeclaration[379,425]
          id: Identifier[388,391] name="log"
          params: Identifier[392,397] name="value"
          body: BlockStatement[399,425]
            body: ExpressionStatement[403,422]
              expression: CallExpression[403,421]
                callee: MemberExpression[403,414]
                  object: Identifier[403,410] name="console"
                  property: Identifier[411,414] name="log"
                arguments: Identifier[415,420] name="value"
        body[1]: VariableDeclaration[427,464] kind="const"
          declarations: VariableDeclarator[433,463]
            id: Identifier[433,438] name="value"
            init: SequenceExpression[442,462]
              expressions[0]: CallExpression[442,454]
                callee: Identifier[442,445] name="log"
                arguments: Literal[446,453] value="first" raw="\"first\""
              expressions[1]: CallExpression[456,462]
                callee: Identifier[456,459] name="run"
                arguments: Literal[460,461] value=4 raw="4"
        body[2]: ExpressionStatement[466,510]
          expression: SequenceExpression[466,509]
            expressions[0]: CallExpression[466,472]
              callee: Identifier[466,469] name="run"
              arguments: Literal[470,471] value=5 raw="5"
            expressions[1]: CallExpression[474,487]
              callee: Identifier[474,477] name="log"
              arguments: Literal[478,486] value="second" raw="\"second\""
            expressions[2]: CallExpression[489,495]
              callee: Identifier[489,492] name="run"
              arguments: Literal[493,494] value=6 raw="6"
            expressions[3]: CallExpression[497,509]
              callee: Identifier[497,500] name="log"
              arguments: Literal[501,508] value="third" raw="\"third\""
        body[3]: ReturnStatement[512,525]
          argument: Identifier[519,524] name="value"
  body[2]: ExportNamedDeclaration[528,625]
    declaration: FunctionDeclaration[535,625]
      id: Identifier[544,553] name="commented"
      params[0]: Identifier[554,555] name="a"
      params[1]: Identifier[557,560] name="run"
      body: BlockStatement[562,625]
        body: IfStatement[565,623]
          test: Identifier[569,570] name="a"
          consequent: ExpressionStatement[572,579]
            expression: CallExpression[572,578]
              callee: Identifier[572,575] name="run"
              arguments: Literal[576,577] value=7 raw="7"
          alternate: ExpressionStatement[598,623]
            expression: CallExpression[598,622]
              callee: MemberExpression[598,609]
                object: Identifier[598,605] name="console"
                property: Identifier[606,609] name="log"
              arguments: Literal[610,621] value="commented" raw="\"commented\""
```

## prints {"mode":"beautify"}: code

```
export function branches(a, b, run) {
  if (a) if (b()) console.log("nested");
  if (a) run(1); else if (b()) console.log("else if");
  if (a) console.log("kept else"); else run(2);
  if (b()) console.log(run(3)); else console.log("both");
}
export function calls(run) {
  function log(value) {
    console.log(value);
  }
  const value = (log("first"), run(4));
  run(5), log("second"), run(6), log("third");
  return value;
}
export function commented(a, run) {
  if (a) run(7); else console.log("commented");
}
```

## prints {"mode":"minify"}: code

```
export function branches(a,b,run){if(a)if(b())console.log("nested");if(a)run(1);else if(b())console.log("else if");if(a)console.log("kept else");else run(2);if(b())console.log(run(3));else console.log("both")}export function calls(run){function log(value){console.log(value)}const value=(log("first"),run(4));run(5),log("second"),run(6),log("third");return value}export function commented(a,run){if(a)run(7);else console.log("commented")}
```

## prints {"mode":"minify","compress":{"drop_console":true},"mangle":{}}: code

```
export function branches(o,e,n){o&&e(),o?n(1):e(),o||n(2),e()}export function calls(o){function e(o){}let n=o(4);return o(5),o(6),n}export function commented(o,e){if(o)e(7);else/*! kept */;}
```

## prints {"mode":"minify","compress":{"drop_console":true,"side_effects":false},"mangle":false}: code

```
export function branches(a,b,run){a&&b(),a?run(1):b(),a||run(2),b()}export function calls(run){function log(value){}let value=(log(),run(4));return run(5),log(),run(6),log(),value}export function commented(a,run){if(a)run(7);else/*! kept */;}
```

## prints {"mode":"copy"}: code

```
// A branch only logging goes, and its test stays.
export function branches(a, b, run) {
	if (a) if (b()) console.log("nested");
	if (a) run(1);
	else if (b()) console.log("else if");
	if (a) console.log("kept else");
	else run(2);
	if (b()) console.log(run(3));
	else console.log("both");
}
// A call only logging runs nothing, wherever it stands.
export function calls(run) {
	function log(value) {
		console.log(value);
	}
	const value = (log("first"), run(4));
	run(5), log("second"), run(6), log("third");
	return value;
}
export function commented(a, run) {
	if (a) run(7);
	else /*! kept */ console.log("commented");
}

```
