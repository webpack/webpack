## tokenizes: tokens

```
comment[0,78|2,78|0,2]// name[79,89] .[89,90] name[90,95] =[96,97] [[98,99] ][99,100] ;[100,101] name[102,112] .[112,113] name[113,117] =[118,119] function[120,128] ([129,130] name[130,135] )[135,136] {[137,138] name[140,150] .[150,151] name[151,156] .[156,157] name[157,161] ([161,162] name[162,167] )[167,168] ;[168,169] return[171,177] name[178,183] ;[183,184] }[185,186] ;[186,187] name[188,198] .[198,199] name[199,205] =[206,207] function[208,216] ([217,218] )[218,219] {[220,221] ([223,224] ([224,225] name[225,229] )[229,230] =>[231,233] {[234,235] if[238,240] ([241,242] name[242,246] )[246,247] {[248,249] string[253,259|254,258]="text" ;[259,260] }[263,264] return[267,273] name[274,284] .[284,285] name[285,289] ([289,290] string[290,297|291,296]="arrow" )[297,298] ;[298,299] }[301,302] )[302,303] ([303,304] )[304,305] ;[305,306] }[307,308] ;[308,309] name[310,320] .[320,321] name[321,327] =[328,329] function[330,338] ([339,340] )[340,341] {[342,343] ([345,346] function[346,354] ([355,356] name[356,360] )[360,361] {[362,363] if[366,368] ([369,370] name[370,374] )[374,375] {[376,377] string[381,387|382,386]="text" ;[387,388] }[391,392] name[395,405] .[405,406] name[406,410] ([410,411] string[411,421|412,420]="function" )[421,422] ;[422,423] }[425,426] )[426,427] ([427,428] num[428,429] )[429,430] ;[430,431] }[432,433] ;[433,434] name[435,442] .[442,443] name[443,446] ([446,447] name[449,453] .[453,454] name[454,463] ([463,464] [[464,465] typeof[468,474] name[475,485] .[485,486] name[486,492] ([492,493] num[493,494] )[494,495] ,[495,496] name[499,509] .[509,510] name[510,516] ([516,517] num[517,518] )[518,519] ,[519,520] typeof[523,529] name[530,540] .[540,541] name[541,547] ([547,548] num[548,549] )[549,550] ,[550,551] name[554,564] .[564,565] name[565,571] ([571,572] num[572,573] )[573,574] ,[574,575] name[578,588] .[588,589] name[589,594] ][596,597] )[597,598] )[599,600] ;[600,601] end=602
```

## parses: tree

```
Program[0,602] sourceType="module"
  body[0]: ExpressionStatement[79,101]
    expression: AssignmentExpression[79,100] operator="="
      left: MemberExpression[79,95]
        object: Identifier[79,89] name="globalThis"
        property: Identifier[90,95] name="order"
      right: ArrayExpression[98,100]
  body[1]: ExpressionStatement[102,187]
    expression: AssignmentExpression[102,186] operator="="
      left: MemberExpression[102,117]
        object: Identifier[102,112] name="globalThis"
        property: Identifier[113,117] name="note"
      right: FunctionExpression[120,186]
        params: Identifier[130,135] name="value"
        body: BlockStatement[137,186]
          body[0]: ExpressionStatement[140,169]
            expression: CallExpression[140,168]
              callee: MemberExpression[140,161]
                object: MemberExpression[140,156]
                  object: Identifier[140,150] name="globalThis"
                  property: Identifier[151,156] name="order"
                property: Identifier[157,161] name="push"
              arguments: Identifier[162,167] name="value"
          body[1]: ReturnStatement[171,184]
            argument: Identifier[178,183] name="value"
  body[2]: ExpressionStatement[188,309]
    expression: AssignmentExpression[188,308] operator="="
      left: MemberExpression[188,205]
        object: Identifier[188,198] name="globalThis"
        property: Identifier[199,205] name="check0"
      right: FunctionExpression[208,308]
        body: BlockStatement[220,308]
          body: ExpressionStatement[223,306]
            expression: CallExpression[223,305]
              callee: ArrowFunctionExpression[224,302]
                params: Identifier[225,229] name="flag"
                body: BlockStatement[234,302]
                  body[0]: IfStatement[238,264]
                    test: Identifier[242,246] name="flag"
                    consequent: BlockStatement[248,264]
                      body: ExpressionStatement[253,260]
                        expression: Literal[253,259] value="text" raw="\"text\""
                  body[1]: ReturnStatement[267,299]
                    argument: CallExpression[274,298]
                      callee: MemberExpression[274,289]
                        object: Identifier[274,284] name="globalThis"
                        property: Identifier[285,289] name="note"
                      arguments: Literal[290,297] value="arrow" raw="\"arrow\""
  body[3]: ExpressionStatement[310,434]
    expression: AssignmentExpression[310,433] operator="="
      left: MemberExpression[310,327]
        object: Identifier[310,320] name="globalThis"
        property: Identifier[321,327] name="check1"
      right: FunctionExpression[330,433]
        body: BlockStatement[342,433]
          body: ExpressionStatement[345,431]
            expression: CallExpression[345,430]
              callee: FunctionExpression[346,426]
                params: Identifier[356,360] name="flag"
                body: BlockStatement[362,426]
                  body[0]: IfStatement[366,392]
                    test: Identifier[370,374] name="flag"
                    consequent: BlockStatement[376,392]
                      body: ExpressionStatement[381,388]
                        expression: Literal[381,387] value="text" raw="\"text\""
                  body[1]: ExpressionStatement[395,423]
                    expression: CallExpression[395,422]
                      callee: MemberExpression[395,410]
                        object: Identifier[395,405] name="globalThis"
                        property: Identifier[406,410] name="note"
                      arguments: Literal[411,421] value="function" raw="\"function\""
              arguments: Literal[428,429] value=1 raw="1"
  body[4]: ExpressionStatement[435,601]
    expression: CallExpression[435,600]
      callee: MemberExpression[435,446]
        object: Identifier[435,442] name="console"
        property: Identifier[443,446] name="log"
      arguments: CallExpression[449,598]
        callee: MemberExpression[449,463]
          object: Identifier[449,453] name="JSON"
          property: Identifier[454,463] name="stringify"
        arguments: ArrayExpression[464,597]
          elements[0]: UnaryExpression[468,495] prefix operator="typeof"
            argument: CallExpression[475,495]
              callee: MemberExpression[475,492]
                object: Identifier[475,485] name="globalThis"
                property: Identifier[486,492] name="check0"
              arguments: Literal[493,494] value=1 raw="1"
          elements[1]: CallExpression[499,519]
            callee: MemberExpression[499,516]
              object: Identifier[499,509] name="globalThis"
              property: Identifier[510,516] name="check0"
            arguments: Literal[517,518] value=0 raw="0"
          elements[2]: UnaryExpression[523,550] prefix operator="typeof"
            argument: CallExpression[530,550]
              callee: MemberExpression[530,547]
                object: Identifier[530,540] name="globalThis"
                property: Identifier[541,547] name="check1"
              arguments: Literal[548,549] value=1 raw="1"
          elements[3]: CallExpression[554,574]
            callee: MemberExpression[554,571]
              object: Identifier[554,564] name="globalThis"
              property: Identifier[565,571] name="check1"
            arguments: Literal[572,573] value=0 raw="0"
          elements[4]: MemberExpression[578,594]
            object: Identifier[578,588] name="globalThis"
            property: Identifier[589,594] name="order"
```

## prints {"mode":"beautify"}: code

```
globalThis.order = [];
globalThis.note = function (value) {
  globalThis.order.push(value);
  return value;
};
globalThis.check0 = function () {
  (
    (flag) => {
      if (flag) {
        "text";
      }
      return globalThis.note("arrow");
    }
  )();
};
globalThis.check1 = function () {
  (
    function (flag) {
      if (flag) {
        "text";
      }
      globalThis.note("function");
    }
  )(1);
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
globalThis.order=[];globalThis.note=function(value){globalThis.order.push(value);return value};globalThis.check0=function(){(flag=>{if(flag){"text"}return globalThis.note("arrow")})()};globalThis.check1=function(){(function(flag){if(flag){"text"}globalThis.note("function")})(1)};console.log(JSON.stringify([typeof globalThis.check0(1),globalThis.check0(0),typeof globalThis.check1(1),globalThis.check1(0),globalThis.order]));
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":false}: code

```
globalThis.order=[],globalThis.note=function(value){return globalThis.order.push(value),value},globalThis.check0=function(){globalThis.note("arrow")},globalThis.check1=function(){globalThis.note("function")},console.log(JSON.stringify([typeof globalThis.check0(1),globalThis.check0(0),typeof globalThis.check1(1),globalThis.check1(0),globalThis.order]));
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{}}: code

```
globalThis.order=[],globalThis.note=function(l){return globalThis.order.push(l),l},globalThis.check0=function(){globalThis.note("arrow")},globalThis.check1=function(){globalThis.note("function")},console.log(JSON.stringify([typeof globalThis.check0(1),globalThis.check0(0),typeof globalThis.check1(1),globalThis.check1(0),globalThis.order]));
```

## prints {"mode":"copy"}: code

```
// A string alone in a branch of a function called in place hung the minifier.
globalThis.order = [];
globalThis.note = function (value) {
	globalThis.order.push(value);
	return value;
};
globalThis.check0 = function () {
	((flag) => {
		if (flag) {
			"text";
		}
		return globalThis.note("arrow");
	})();
};
globalThis.check1 = function () {
	(function (flag) {
		if (flag) {
			"text";
		}
		globalThis.note("function");
	})(1);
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
