## tokenizes: tokens

```
comment[0,75|2,75|0,2]// name[76,86] .[86,87] name[87,92] =[93,94] [[95,96] ][96,97] ;[97,98] name[99,109] .[109,110] name[110,114] =[115,116] function[117,125] ([126,127] name[127,132] )[132,133] {[134,135] name[137,147] .[147,148] name[148,153] .[153,154] name[154,158] ([158,159] name[159,164] )[164,165] ;[165,166] return[168,174] name[175,180] ;[180,181] }[182,183] ;[183,184] name[185,195] .[195,196] name[196,202] =[203,204] function[205,213] ([214,215] name[215,220] )[220,221] {[222,223] if[225,227] ([228,229] name[229,234] )[234,235] return[238,244] ([245,246] ([246,247] )[247,248] =>[249,251] {[252,253] ([257,258] ([258,259] name[259,264] )[264,265] =>[266,268] {[269,270] return[275,281] name[282,292] .[292,293] name[293,297] ([297,298] name[298,303] )[303,304] ;[304,305] }[309,310] )[310,311] ([311,312] string[312,320|313,319]="prefix" )[320,321] ;[321,322] return[326,332] name[333,343] .[343,344] name[344,348] ([348,349] string[349,356|350,355]="value" )[356,357] ;[357,358] }[361,362] )[362,363] ([363,364] )[364,365] ;[365,366] return[368,374] name[375,380] ;[380,381] }[382,383] ;[383,384] name[385,395] .[395,396] name[396,402] =[403,404] function[405,413] ([414,415] name[415,420] )[420,421] {[422,423] ([425,426] ([426,427] name[427,432] )[432,433] =>[434,436] {[437,438] return[441,447] ([448,449] name[449,454] ,[454,455] void[456,460] num[461,462] )[462,463] ;[463,464] }[466,467] )[467,468] ([468,469] name[469,479] .[479,480] name[480,484] ([484,485] string[485,495|486,494]="argument" )[495,496] )[496,497] ;[497,498] return[500,506] name[507,512] ;[512,513] }[514,515] ;[515,516] name[517,524] .[524,525] name[525,528] ([528,529] name[531,535] .[535,536] name[536,545] ([545,546] [[546,547] typeof[550,556] name[557,567] .[567,568] name[568,574] ([574,575] num[575,576] )[576,577] ,[577,578] name[581,591] .[591,592] name[592,598] ([598,599] num[599,600] )[600,601] ,[601,602] typeof[605,611] name[612,622] .[622,623] name[623,629] ([629,630] num[630,631] )[631,632] ,[632,633] name[636,646] .[646,647] name[647,653] ([653,654] num[654,655] )[655,656] ,[656,657] name[660,670] .[670,671] name[671,676] ][678,679] )[679,680] )[681,682] ;[682,683] end=684
```

## parses: tree

```
Program[0,684] sourceType="module"
  body[0]: ExpressionStatement[76,98]
    expression: AssignmentExpression[76,97] operator="="
      left: MemberExpression[76,92]
        object: Identifier[76,86] name="globalThis"
        property: Identifier[87,92] name="order"
      right: ArrayExpression[95,97]
  body[1]: ExpressionStatement[99,184]
    expression: AssignmentExpression[99,183] operator="="
      left: MemberExpression[99,114]
        object: Identifier[99,109] name="globalThis"
        property: Identifier[110,114] name="note"
      right: FunctionExpression[117,183]
        params: Identifier[127,132] name="value"
        body: BlockStatement[134,183]
          body[0]: ExpressionStatement[137,166]
            expression: CallExpression[137,165]
              callee: MemberExpression[137,158]
                object: MemberExpression[137,153]
                  object: Identifier[137,147] name="globalThis"
                  property: Identifier[148,153] name="order"
                property: Identifier[154,158] name="push"
              arguments: Identifier[159,164] name="value"
          body[1]: ReturnStatement[168,181]
            argument: Identifier[175,180] name="value"
  body[2]: ExpressionStatement[185,384]
    expression: AssignmentExpression[185,383] operator="="
      left: MemberExpression[185,202]
        object: Identifier[185,195] name="globalThis"
        property: Identifier[196,202] name="check0"
      right: FunctionExpression[205,383]
        params: Identifier[215,220] name="value"
        body: BlockStatement[222,383]
          body[0]: IfStatement[225,366]
            test: Identifier[229,234] name="value"
            consequent: ReturnStatement[238,366]
              argument: CallExpression[245,365]
                callee: ArrowFunctionExpression[246,362]
                  body: BlockStatement[252,362]
                    body[0]: ExpressionStatement[257,322]
                      expression: CallExpression[257,321]
                        callee: ArrowFunctionExpression[258,310]
                          params: Identifier[259,264] name="inner"
                          body: BlockStatement[269,310]
                            body: ReturnStatement[275,305]
                              argument: CallExpression[282,304]
                                callee: MemberExpression[282,297]
                                  object: Identifier[282,292] name="globalThis"
                                  property: Identifier[293,297] name="note"
                                arguments: Identifier[298,303] name="inner"
                        arguments: Literal[312,320] value="prefix" raw="\"prefix\""
                    body[1]: ReturnStatement[326,358]
                      argument: CallExpression[333,357]
                        callee: MemberExpression[333,348]
                          object: Identifier[333,343] name="globalThis"
                          property: Identifier[344,348] name="note"
                        arguments: Literal[349,356] value="value" raw="\"value\""
          body[1]: ReturnStatement[368,381]
            argument: Identifier[375,380] name="value"
  body[3]: ExpressionStatement[385,516]
    expression: AssignmentExpression[385,515] operator="="
      left: MemberExpression[385,402]
        object: Identifier[385,395] name="globalThis"
        property: Identifier[396,402] name="check1"
      right: FunctionExpression[405,515]
        params: Identifier[415,420] name="value"
        body: BlockStatement[422,515]
          body[0]: ExpressionStatement[425,498]
            expression: CallExpression[425,497]
              callee: ArrowFunctionExpression[426,467]
                params: Identifier[427,432] name="inner"
                body: BlockStatement[437,467]
                  body: ReturnStatement[441,464]
                    argument: SequenceExpression[449,462]
                      expressions[0]: Identifier[449,454] name="inner"
                      expressions[1]: UnaryExpression[456,462] prefix operator="void"
                        argument: Literal[461,462] value=0 raw="0"
              arguments: CallExpression[469,496]
                callee: MemberExpression[469,484]
                  object: Identifier[469,479] name="globalThis"
                  property: Identifier[480,484] name="note"
                arguments: Literal[485,495] value="argument" raw="\"argument\""
          body[1]: ReturnStatement[500,513]
            argument: Identifier[507,512] name="value"
  body[4]: ExpressionStatement[517,683]
    expression: CallExpression[517,682]
      callee: MemberExpression[517,528]
        object: Identifier[517,524] name="console"
        property: Identifier[525,528] name="log"
      arguments: CallExpression[531,680]
        callee: MemberExpression[531,545]
          object: Identifier[531,535] name="JSON"
          property: Identifier[536,545] name="stringify"
        arguments: ArrayExpression[546,679]
          elements[0]: UnaryExpression[550,577] prefix operator="typeof"
            argument: CallExpression[557,577]
              callee: MemberExpression[557,574]
                object: Identifier[557,567] name="globalThis"
                property: Identifier[568,574] name="check0"
              arguments: Literal[575,576] value=1 raw="1"
          elements[1]: CallExpression[581,601]
            callee: MemberExpression[581,598]
              object: Identifier[581,591] name="globalThis"
              property: Identifier[592,598] name="check0"
            arguments: Literal[599,600] value=0 raw="0"
          elements[2]: UnaryExpression[605,632] prefix operator="typeof"
            argument: CallExpression[612,632]
              callee: MemberExpression[612,629]
                object: Identifier[612,622] name="globalThis"
                property: Identifier[623,629] name="check1"
              arguments: Literal[630,631] value=1 raw="1"
          elements[3]: CallExpression[636,656]
            callee: MemberExpression[636,653]
              object: Identifier[636,646] name="globalThis"
              property: Identifier[647,653] name="check1"
            arguments: Literal[654,655] value=0 raw="0"
          elements[4]: MemberExpression[660,676]
            object: Identifier[660,670] name="globalThis"
            property: Identifier[671,676] name="order"
```

## prints {"mode":"beautify"}: code

```
globalThis.order = [];
globalThis.note = function (value) {
  globalThis.order.push(value);
  return value;
};
globalThis.check0 = function (value) {
  if (value) return (
    () => {
      ((inner) => globalThis.note(inner))("prefix");
      return globalThis.note("value");
    }
  )();
  return value;
};
globalThis.check1 = function (value) {
  ((inner) => (inner, void 0))(globalThis.note("argument"));
  return value;
};
console.log(
  JSON.stringify(
    [
      typeof globalThis.check0(1),
      globalThis.check0(0),
      typeof globalThis.check1(1),
      globalThis.check1(0),
      globalThis.order
    ]
  )
);
```

## prints {"mode":"minify"}: code

```
globalThis.order=[];globalThis.note=function(value){globalThis.order.push(value);return value};globalThis.check0=function(value){if(value)return(()=>{(inner=>globalThis.note(inner))("prefix");return globalThis.note("value")})();return value};globalThis.check1=function(value){(inner=>(inner,void 0))(globalThis.note("argument"));return value};console.log(JSON.stringify([typeof globalThis.check0(1),globalThis.check0(0),typeof globalThis.check1(1),globalThis.check1(0),globalThis.order]));
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":false}: code

```
globalThis.order=[],globalThis.note=function(value){return globalThis.order.push(value),value},globalThis.check0=function(value){return value?(globalThis.note("prefix"),globalThis.note("value")):value},globalThis.check1=function(value){return globalThis.note("argument"),value},console.log(JSON.stringify([typeof globalThis.check0(1),globalThis.check0(0),typeof globalThis.check1(1),globalThis.check1(0),globalThis.order]));
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{}}: code

```
globalThis.order=[],globalThis.note=function(e){return globalThis.order.push(e),e},globalThis.check0=function(e){return e?(globalThis.note("prefix"),globalThis.note("value")):e},globalThis.check1=function(e){return globalThis.note("argument"),e},console.log(JSON.stringify([typeof globalThis.check0(1),globalThis.check0(0),typeof globalThis.check1(1),globalThis.check1(0),globalThis.order]));
```

## prints {"mode":"copy"}: code

```
// What a function called in place returns last still runs where it prints.
globalThis.order = [];
globalThis.note = function (value) {
	globalThis.order.push(value);
	return value;
};
globalThis.check0 = function (value) {
	if (value)
		return (() => {
			((inner) => {
				return globalThis.note(inner);
			})("prefix");
			return globalThis.note("value");
		})();
	return value;
};
globalThis.check1 = function (value) {
	((inner) => {
		return (inner, void 0);
	})(globalThis.note("argument"));
	return value;
};
console.log(
	JSON.stringify([
		typeof globalThis.check0(1),
		globalThis.check0(0),
		typeof globalThis.check1(1),
		globalThis.check1(0),
		globalThis.order
	])
);

```
