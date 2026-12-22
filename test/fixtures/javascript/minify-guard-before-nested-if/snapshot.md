## tokenizes: tokens

```
comment[0,80|2,80|0,2]// name[81,91] .[91,92] name[92,97] =[98,99] [[100,101] ][101,102] ;[102,103] name[104,114] .[114,115] name[115,119] =[120,121] function[122,130] ([131,132] name[132,137] )[137,138] {[139,140] name[142,152] .[152,153] name[153,158] .[158,159] name[159,163] ([163,164] name[164,169] )[169,170] ;[170,171] return[173,179] name[180,185] ;[185,186] }[187,188] ;[188,189] name[190,200] .[200,201] name[201,207] =[208,209] function[210,218] ([219,220] name[220,225] )[225,226] {[227,228] if[230,232] ([233,234] name[234,239] )[239,240] return[241,247] ;[247,248] if[250,252] ([253,254] name[254,264] .[264,265] name[265,269] ([269,270] string[270,273|271,272]="a" )[273,274] )[274,275] {[276,277] if[280,282] ([283,284] name[284,294] .[294,295] name[295,299] ([299,300] string[300,303|301,302]="b" )[303,304] )[304,305] {[306,307] name[311,321] .[321,322] name[322,326] ([326,327] string[327,333|328,332]="both" )[333,334] ;[334,335] }[338,339] }[341,342] }[343,344] ;[344,345] name[346,356] .[356,357] name[357,363] =[364,365] function[366,374] ([375,376] name[376,381] )[381,382] {[383,384] if[386,388] ([389,390] name[390,395] )[395,396] return[397,403] ;[403,404] if[406,408] ([409,410] name[410,420] .[420,421] name[421,425] ([425,426] string[426,429|427,428]="a" )[429,430] )[430,431] {[432,433] if[436,438] ([439,440] name[440,450] .[450,451] name[451,455] ([455,456] string[456,459|457,458]="b" )[459,460] )[460,461] {[462,463] if[467,469] ([470,471] name[471,481] .[481,482] name[482,486] ([486,487] string[487,490|488,489]="c" )[490,491] )[491,492] {[493,494] name[499,509] .[509,510] name[510,514] ([514,515] string[515,520|516,519]="all" )[520,521] ;[521,522] }[526,527] }[530,531] }[533,534] }[535,536] ;[536,537] name[538,545] .[545,546] name[546,549] ([549,550] name[552,556] .[556,557] name[557,566] ([566,567] [[567,568] typeof[571,577] name[578,588] .[588,589] name[589,595] ([595,596] num[596,597] )[597,598] ,[598,599] name[602,612] .[612,613] name[613,619] ([619,620] num[620,621] )[621,622] ,[622,623] typeof[626,632] name[633,643] .[643,644] name[644,650] ([650,651] num[651,652] )[652,653] ,[653,654] name[657,667] .[667,668] name[668,674] ([674,675] num[675,676] )[676,677] ,[677,678] name[681,691] .[691,692] name[692,697] ][699,700] )[700,701] )[702,703] ;[703,704] end=705
```

## parses: tree

```
Program[0,705] sourceType="module"
  body[0]: ExpressionStatement[81,103]
    expression: AssignmentExpression[81,102] operator="="
      left: MemberExpression[81,97]
        object: Identifier[81,91] name="globalThis"
        property: Identifier[92,97] name="order"
      right: ArrayExpression[100,102]
  body[1]: ExpressionStatement[104,189]
    expression: AssignmentExpression[104,188] operator="="
      left: MemberExpression[104,119]
        object: Identifier[104,114] name="globalThis"
        property: Identifier[115,119] name="note"
      right: FunctionExpression[122,188]
        params: Identifier[132,137] name="value"
        body: BlockStatement[139,188]
          body[0]: ExpressionStatement[142,171]
            expression: CallExpression[142,170]
              callee: MemberExpression[142,163]
                object: MemberExpression[142,158]
                  object: Identifier[142,152] name="globalThis"
                  property: Identifier[153,158] name="order"
                property: Identifier[159,163] name="push"
              arguments: Identifier[164,169] name="value"
          body[1]: ReturnStatement[173,186]
            argument: Identifier[180,185] name="value"
  body[2]: ExpressionStatement[190,345]
    expression: AssignmentExpression[190,344] operator="="
      left: MemberExpression[190,207]
        object: Identifier[190,200] name="globalThis"
        property: Identifier[201,207] name="check0"
      right: FunctionExpression[210,344]
        params: Identifier[220,225] name="value"
        body: BlockStatement[227,344]
          body[0]: IfStatement[230,248]
            test: Identifier[234,239] name="value"
            consequent: ReturnStatement[241,248]
          body[1]: IfStatement[250,342]
            test: CallExpression[254,274]
              callee: MemberExpression[254,269]
                object: Identifier[254,264] name="globalThis"
                property: Identifier[265,269] name="note"
              arguments: Literal[270,273] value="a" raw="\"a\""
            consequent: BlockStatement[276,342]
              body: IfStatement[280,339]
                test: CallExpression[284,304]
                  callee: MemberExpression[284,299]
                    object: Identifier[284,294] name="globalThis"
                    property: Identifier[295,299] name="note"
                  arguments: Literal[300,303] value="b" raw="\"b\""
                consequent: BlockStatement[306,339]
                  body: ExpressionStatement[311,335]
                    expression: CallExpression[311,334]
                      callee: MemberExpression[311,326]
                        object: Identifier[311,321] name="globalThis"
                        property: Identifier[322,326] name="note"
                      arguments: Literal[327,333] value="both" raw="\"both\""
  body[3]: ExpressionStatement[346,537]
    expression: AssignmentExpression[346,536] operator="="
      left: MemberExpression[346,363]
        object: Identifier[346,356] name="globalThis"
        property: Identifier[357,363] name="check1"
      right: FunctionExpression[366,536]
        params: Identifier[376,381] name="value"
        body: BlockStatement[383,536]
          body[0]: IfStatement[386,404]
            test: Identifier[390,395] name="value"
            consequent: ReturnStatement[397,404]
          body[1]: IfStatement[406,534]
            test: CallExpression[410,430]
              callee: MemberExpression[410,425]
                object: Identifier[410,420] name="globalThis"
                property: Identifier[421,425] name="note"
              arguments: Literal[426,429] value="a" raw="\"a\""
            consequent: BlockStatement[432,534]
              body: IfStatement[436,531]
                test: CallExpression[440,460]
                  callee: MemberExpression[440,455]
                    object: Identifier[440,450] name="globalThis"
                    property: Identifier[451,455] name="note"
                  arguments: Literal[456,459] value="b" raw="\"b\""
                consequent: BlockStatement[462,531]
                  body: IfStatement[467,527]
                    test: CallExpression[471,491]
                      callee: MemberExpression[471,486]
                        object: Identifier[471,481] name="globalThis"
                        property: Identifier[482,486] name="note"
                      arguments: Literal[487,490] value="c" raw="\"c\""
                    consequent: BlockStatement[493,527]
                      body: ExpressionStatement[499,522]
                        expression: CallExpression[499,521]
                          callee: MemberExpression[499,514]
                            object: Identifier[499,509] name="globalThis"
                            property: Identifier[510,514] name="note"
                          arguments: Literal[515,520] value="all" raw="\"all\""
  body[4]: ExpressionStatement[538,704]
    expression: CallExpression[538,703]
      callee: MemberExpression[538,549]
        object: Identifier[538,545] name="console"
        property: Identifier[546,549] name="log"
      arguments: CallExpression[552,701]
        callee: MemberExpression[552,566]
          object: Identifier[552,556] name="JSON"
          property: Identifier[557,566] name="stringify"
        arguments: ArrayExpression[567,700]
          elements[0]: UnaryExpression[571,598] prefix operator="typeof"
            argument: CallExpression[578,598]
              callee: MemberExpression[578,595]
                object: Identifier[578,588] name="globalThis"
                property: Identifier[589,595] name="check0"
              arguments: Literal[596,597] value=1 raw="1"
          elements[1]: CallExpression[602,622]
            callee: MemberExpression[602,619]
              object: Identifier[602,612] name="globalThis"
              property: Identifier[613,619] name="check0"
            arguments: Literal[620,621] value=0 raw="0"
          elements[2]: UnaryExpression[626,653] prefix operator="typeof"
            argument: CallExpression[633,653]
              callee: MemberExpression[633,650]
                object: Identifier[633,643] name="globalThis"
                property: Identifier[644,650] name="check1"
              arguments: Literal[651,652] value=1 raw="1"
          elements[3]: CallExpression[657,677]
            callee: MemberExpression[657,674]
              object: Identifier[657,667] name="globalThis"
              property: Identifier[668,674] name="check1"
            arguments: Literal[675,676] value=0 raw="0"
          elements[4]: MemberExpression[681,697]
            object: Identifier[681,691] name="globalThis"
            property: Identifier[692,697] name="order"
```

## prints {"mode":"beautify"}: code

```
globalThis.order = [];
globalThis.note = function (value) {
  globalThis.order.push(value);
  return value;
};
globalThis.check0 = function (value) {
  if (value) return;
  if (globalThis.note("a")) {
    if (globalThis.note("b")) {
      globalThis.note("both");
    }
  }
};
globalThis.check1 = function (value) {
  if (value) return;
  if (globalThis.note("a")) {
    if (globalThis.note("b")) {
      if (globalThis.note("c")) {
        globalThis.note("all");
      }
    }
  }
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
globalThis.order=[];globalThis.note=function(value){globalThis.order.push(value);return value};globalThis.check0=function(value){if(value)return;if(globalThis.note("a")){if(globalThis.note("b")){globalThis.note("both")}}};globalThis.check1=function(value){if(value)return;if(globalThis.note("a")){if(globalThis.note("b")){if(globalThis.note("c")){globalThis.note("all")}}}};console.log(JSON.stringify([typeof globalThis.check0(1),globalThis.check0(0),typeof globalThis.check1(1),globalThis.check1(0),globalThis.order]));
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":false}: code

```
globalThis.order=[],globalThis.note=function(value){return globalThis.order.push(value),value},globalThis.check0=function(value){if(!value&&globalThis.note("a")&&globalThis.note("b"))globalThis.note("both")},globalThis.check1=function(value){if(!value&&globalThis.note("a")&&globalThis.note("b")&&globalThis.note("c"))globalThis.note("all")},console.log(JSON.stringify([typeof globalThis.check0(1),globalThis.check0(0),typeof globalThis.check1(1),globalThis.check1(0),globalThis.order]));
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{}}: code

```
globalThis.order=[],globalThis.note=function(l){return globalThis.order.push(l),l},globalThis.check0=function(l){if(!l&&globalThis.note("a")&&globalThis.note("b"))globalThis.note("both")},globalThis.check1=function(l){if(!l&&globalThis.note("a")&&globalThis.note("b")&&globalThis.note("c"))globalThis.note("all")},console.log(JSON.stringify([typeof globalThis.check0(1),globalThis.check0(0),typeof globalThis.check1(1),globalThis.check1(0),globalThis.order]));
```

## prints {"mode":"copy"}: code

```
// `if(a)return;if(b){if(c){d}}` ending a function continues one `if(!a&&b&&c)`.
globalThis.order = [];
globalThis.note = function (value) {
	globalThis.order.push(value);
	return value;
};
globalThis.check0 = function (value) {
	if (value) return;
	if (globalThis.note("a")) {
		if (globalThis.note("b")) {
			globalThis.note("both");
		}
	}
};
globalThis.check1 = function (value) {
	if (value) return;
	if (globalThis.note("a")) {
		if (globalThis.note("b")) {
			if (globalThis.note("c")) {
				globalThis.note("all");
			}
		}
	}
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
