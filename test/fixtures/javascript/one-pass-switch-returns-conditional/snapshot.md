## tokenizes: tokens

```
comment[0,73|2,73|0,2]// function[74,82] name[83,87] ([87,88] name[88,92] )[92,93] {[94,95] switch[97,103] ([104,105] name[105,109] )[109,110] {[111,112] case[115,119] string[120,125|121,124]="bar" :[125,126] return[130,136] string[137,143|138,142]="PASS" ;[143,144] default[147,154] :[154,155] return[159,165] string[166,172|167,171]="FAIL" ;[172,173] }[175,176] }[177,178] name[179,186] .[186,187] name[187,190] ([190,191] name[191,195] ([195,196] string[196,201|197,200]="bar" )[201,202] ,[202,203] name[204,208] ([208,209] string[209,214|210,213]="baz" )[214,215] )[215,216] ;[216,217] function[218,226] name[227,231] ([231,232] name[232,236] ,[236,237] name[238,243] )[243,244] {[245,246] switch[248,254] ([255,256] name[256,260] )[260,261] {[262,263] case[266,270] name[271,276] :[276,277] return[281,287] name[288,292] +/-[293,294] num[295,296] ;[296,297] default[300,307] :[307,308] return[312,318] name[319,323] +/-[324,325] num[326,327] ;[327,328] }[330,331] }[332,333] name[334,341] .[341,342] name[342,345] ([345,346] name[346,350] ([350,351] num[351,352] ,[352,353] num[354,355] )[355,356] ,[356,357] name[358,362] ([362,363] num[363,364] ,[364,365] num[366,367] )[367,368] )[368,369] ;[369,370] function[371,379] name[380,386] ([386,387] name[387,391] )[391,392] {[393,394] switch[396,402] ([403,404] name[404,408] )[408,409] {[410,411] case[414,418] num[419,420] :[420,421] return[425,431] name[432,438] ([438,439] name[439,443] )[443,444] ;[444,445] default[448,455] :[455,456] return[460,466] function[467,475] ([476,477] )[477,478] {[479,480] return[485,491] name[492,496] ;[496,497] }[501,502] ;[502,503] }[505,506] }[507,508] name[509,516] .[516,517] name[517,520] ([520,521] name[521,527] ([527,528] num[528,529] )[529,530] ,[530,531] typeof[532,538] name[539,545] ([545,546] num[546,547] )[547,548] )[548,549] ;[549,550] end=551
```

## parses: tree

```
Program[0,551] sourceType="module"
  body[0]: FunctionDeclaration[74,178]
    id: Identifier[83,87] name="name"
    params: Identifier[88,92] name="kind"
    body: BlockStatement[94,178]
      body: SwitchStatement[97,176]
        discriminant: Identifier[105,109] name="kind"
        cases[0]: SwitchCase[115,144]
          test: Literal[120,125] value="bar" raw="\"bar\""
          consequent: ReturnStatement[130,144]
            argument: Literal[137,143] value="PASS" raw="\"PASS\""
        cases[1]: SwitchCase[147,173]
          consequent: ReturnStatement[159,173]
            argument: Literal[166,172] value="FAIL" raw="\"FAIL\""
  body[1]: ExpressionStatement[179,217]
    expression: CallExpression[179,216]
      callee: MemberExpression[179,190]
        object: Identifier[179,186] name="console"
        property: Identifier[187,190] name="log"
      arguments[0]: CallExpression[191,202]
        callee: Identifier[191,195] name="name"
        arguments: Literal[196,201] value="bar" raw="\"bar\""
      arguments[1]: CallExpression[204,215]
        callee: Identifier[204,208] name="name"
        arguments: Literal[209,214] value="baz" raw="\"baz\""
  body[2]: FunctionDeclaration[218,333]
    id: Identifier[227,231] name="read"
    params[0]: Identifier[232,236] name="kind"
    params[1]: Identifier[238,243] name="value"
    body: BlockStatement[245,333]
      body: SwitchStatement[248,331]
        discriminant: Identifier[256,260] name="kind"
        cases[0]: SwitchCase[266,297]
          test: Identifier[271,276] name="value"
          consequent: ReturnStatement[281,297]
            argument: BinaryExpression[288,296] operator="+"
              left: Identifier[288,292] name="kind"
              right: Literal[295,296] value=1 raw="1"
        cases[1]: SwitchCase[300,328]
          consequent: ReturnStatement[312,328]
            argument: BinaryExpression[319,327] operator="-"
              left: Identifier[319,323] name="kind"
              right: Literal[326,327] value=1 raw="1"
  body[3]: ExpressionStatement[334,370]
    expression: CallExpression[334,369]
      callee: MemberExpression[334,345]
        object: Identifier[334,341] name="console"
        property: Identifier[342,345] name="log"
      arguments[0]: CallExpression[346,356]
        callee: Identifier[346,350] name="read"
        arguments[0]: Literal[351,352] value=1 raw="1"
        arguments[1]: Literal[354,355] value=1 raw="1"
      arguments[1]: CallExpression[358,368]
        callee: Identifier[358,362] name="read"
        arguments[0]: Literal[363,364] value=1 raw="1"
        arguments[1]: Literal[366,367] value=2 raw="2"
  body[4]: FunctionDeclaration[371,508]
    id: Identifier[380,386] name="called"
    params: Identifier[387,391] name="kind"
    body: BlockStatement[393,508]
      body: SwitchStatement[396,506]
        discriminant: Identifier[404,408] name="kind"
        cases[0]: SwitchCase[414,445]
          test: Literal[419,420] value=1 raw="1"
          consequent: ReturnStatement[425,445]
            argument: CallExpression[432,444]
              callee: Identifier[432,438] name="String"
              arguments: Identifier[439,443] name="kind"
        cases[1]: SwitchCase[448,503]
          consequent: ReturnStatement[460,503]
            argument: FunctionExpression[467,502]
              body: BlockStatement[479,502]
                body: ReturnStatement[485,497]
                  argument: Identifier[492,496] name="kind"
  body[5]: ExpressionStatement[509,550]
    expression: CallExpression[509,549]
      callee: MemberExpression[509,520]
        object: Identifier[509,516] name="console"
        property: Identifier[517,520] name="log"
      arguments[0]: CallExpression[521,530]
        callee: Identifier[521,527] name="called"
        arguments: Literal[528,529] value=1 raw="1"
      arguments[1]: UnaryExpression[532,548] prefix operator="typeof"
        argument: CallExpression[539,548]
          callee: Identifier[539,545] name="called"
          arguments: Literal[546,547] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function name(kind) {
  switch (kind) {
    case "bar":
      return "PASS";
    default:
      return "FAIL";
  }
}
console.log(name("bar"), name("baz"));
function read(kind, value) {
  switch (kind) {
    case value:
      return kind + 1;
    default:
      return kind - 1;
  }
}
console.log(read(1, 1), read(1, 2));
function called(kind) {
  switch (kind) {
    case 1:
      return String(kind);
    default:
      return function () {
        return kind;
      };
  }
}
console.log(called(1), typeof called(2));
```

## prints {"mode":"minify"}: code

```
function name(kind){switch(kind){case"bar":return"PASS";default:return"FAIL"}}console.log(name("bar"),name("baz"));function read(kind,value){switch(kind){case value:return kind+1;default:return kind-1}}console.log(read(1,1),read(1,2));function called(kind){switch(kind){case 1:return String(kind);default:return function(){return kind}}}console.log(called(1),typeof called(2));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function name(kind){return"bar"===kind?"PASS":"FAIL"}console.log(name("bar"),name("baz"));function read(kind,value){return kind===value?kind+1:kind-1}console.log(read(1,1),read(1,2));function called(kind){return kind===1?String(kind):function(){return kind}}console.log(called(1),typeof called(2));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function name(kind){return"bar"===kind?"PASS":"FAIL"}console.log(name("bar"),name("baz"));function read(kind,value){return kind===value?kind+1:kind-1}console.log(read(1,1),read(1,2));function called(kind){return kind===1?String(kind):function(){return kind}}console.log(called(1),typeof called(2));
```

## prints {"mode":"copy"}: code

```
// A `switch` whose two cases each return a value returns a `?:` of them.
function name(kind) {
	switch (kind) {
		case "bar":
			return "PASS";
		default:
			return "FAIL";
	}
}
console.log(name("bar"), name("baz"));
function read(kind, value) {
	switch (kind) {
		case value:
			return kind + 1;
		default:
			return kind - 1;
	}
}
console.log(read(1, 1), read(1, 2));
function called(kind) {
	switch (kind) {
		case 1:
			return String(kind);
		default:
			return function () {
				return kind;
			};
	}
}
console.log(called(1), typeof called(2));

```
