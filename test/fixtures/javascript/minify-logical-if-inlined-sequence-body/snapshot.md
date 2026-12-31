## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,30] ([30,31] name[31,32] )[32,33] {[34,35] function[37,45] name[46,50] ([50,51] )[51,52] {[53,54] name[57,60] .[60,61] name[61,65] ([65,66] string[66,73|67,72]="first" )[73,74] ;[74,75] name[78,81] .[81,82] name[82,86] ([86,87] string[87,95|88,94]="second" )[95,96] ;[96,97] }[99,100] if[102,104] ([105,106] name[106,107] )[107,108] name[109,113] ([113,114] )[114,115] ;[115,116] }[117,118] function[119,127] name[128,133] ([133,134] name[134,135] )[135,136] {[137,138] function[140,148] name[149,153] ([153,154] )[154,155] {[156,157] name[160,163] .[163,164] name[164,168] ([168,169] string[169,174|170,173]="one" )[174,175] ;[175,176] name[179,182] .[182,183] name[183,187] ([187,188] string[188,193|189,192]="two" )[193,194] ;[194,195] }[197,198] switch[200,206] ([207,208] name[208,209] )[209,210] {[211,212] case[215,219] num[220,221] :[221,222] name[226,230] ([230,231] )[231,232] ;[232,233] }[235,236] }[237,238] function[239,247] name[248,256] ([256,257] name[257,258] )[258,259] {[260,261] function[263,271] name[272,276] ([276,277] )[277,278] {[279,280] name[283,286] .[286,287] name[287,291] ([291,292] string[292,299|293,298]="three" )[299,300] ;[300,301] name[304,307] .[307,308] name[308,312] ([312,313] string[313,319|314,318]="four" )[319,320] ;[320,321] }[323,324] if[326,328] ([329,330] !/~[330,331] name[331,332] )[332,333] return[334,340] ;[340,341] name[343,347] ([347,348] )[348,349] ;[349,350] }[351,352] name[353,360] ([360,361] num[361,362] )[362,363] ;[363,364] name[365,372] ([372,373] num[373,374] )[374,375] ;[375,376] name[377,385] ([385,386] num[386,387] )[387,388] ;[388,389] name[390,398] ([398,399] num[399,400] )[400,401] ;[401,402] name[403,408] ([408,409] num[409,410] )[410,411] ;[411,412] name[413,418] ([418,419] num[419,420] )[420,421] ;[421,422] name[423,430] .[430,431] name[431,434] ([434,435] name[435,438] .[438,439] name[439,443] ([443,444] )[444,445] )[445,446] ;[446,447] end=448
```

## parses: tree

```
Program[0,448] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,118]
    id: Identifier[23,30] name="guarded"
    params: Identifier[31,32] name="x"
    body: BlockStatement[34,118]
      body[0]: FunctionDeclaration[37,100]
        id: Identifier[46,50] name="both"
        body: BlockStatement[53,100]
          body[0]: ExpressionStatement[57,75]
            expression: CallExpression[57,74]
              callee: MemberExpression[57,65]
                object: Identifier[57,60] name="log"
                property: Identifier[61,65] name="push"
              arguments: Literal[66,73] value="first" raw="\"first\""
          body[1]: ExpressionStatement[78,97]
            expression: CallExpression[78,96]
              callee: MemberExpression[78,86]
                object: Identifier[78,81] name="log"
                property: Identifier[82,86] name="push"
              arguments: Literal[87,95] value="second" raw="\"second\""
      body[1]: IfStatement[102,116]
        test: Identifier[106,107] name="x"
        consequent: ExpressionStatement[109,116]
          expression: CallExpression[109,115]
            callee: Identifier[109,113] name="both"
  body[2]: FunctionDeclaration[119,238]
    id: Identifier[128,133] name="cased"
    params: Identifier[134,135] name="x"
    body: BlockStatement[137,238]
      body[0]: FunctionDeclaration[140,198]
        id: Identifier[149,153] name="both"
        body: BlockStatement[156,198]
          body[0]: ExpressionStatement[160,176]
            expression: CallExpression[160,175]
              callee: MemberExpression[160,168]
                object: Identifier[160,163] name="log"
                property: Identifier[164,168] name="push"
              arguments: Literal[169,174] value="one" raw="\"one\""
          body[1]: ExpressionStatement[179,195]
            expression: CallExpression[179,194]
              callee: MemberExpression[179,187]
                object: Identifier[179,182] name="log"
                property: Identifier[183,187] name="push"
              arguments: Literal[188,193] value="two" raw="\"two\""
      body[1]: SwitchStatement[200,236]
        discriminant: Identifier[208,209] name="x"
        cases: SwitchCase[215,233]
          test: Literal[220,221] value=1 raw="1"
          consequent: ExpressionStatement[226,233]
            expression: CallExpression[226,232]
              callee: Identifier[226,230] name="both"
  body[3]: FunctionDeclaration[239,352]
    id: Identifier[248,256] name="returned"
    params: Identifier[257,258] name="x"
    body: BlockStatement[260,352]
      body[0]: FunctionDeclaration[263,324]
        id: Identifier[272,276] name="both"
        body: BlockStatement[279,324]
          body[0]: ExpressionStatement[283,301]
            expression: CallExpression[283,300]
              callee: MemberExpression[283,291]
                object: Identifier[283,286] name="log"
                property: Identifier[287,291] name="push"
              arguments: Literal[292,299] value="three" raw="\"three\""
          body[1]: ExpressionStatement[304,321]
            expression: CallExpression[304,320]
              callee: MemberExpression[304,312]
                object: Identifier[304,307] name="log"
                property: Identifier[308,312] name="push"
              arguments: Literal[313,319] value="four" raw="\"four\""
      body[1]: IfStatement[326,341]
        test: UnaryExpression[330,332] prefix operator="!"
          argument: Identifier[331,332] name="x"
        consequent: ReturnStatement[334,341]
      body[2]: ExpressionStatement[343,350]
        expression: CallExpression[343,349]
          callee: Identifier[343,347] name="both"
  body[4]: ExpressionStatement[353,364]
    expression: CallExpression[353,363]
      callee: Identifier[353,360] name="guarded"
      arguments: Literal[361,362] value=0 raw="0"
  body[5]: ExpressionStatement[365,376]
    expression: CallExpression[365,375]
      callee: Identifier[365,372] name="guarded"
      arguments: Literal[373,374] value=1 raw="1"
  body[6]: ExpressionStatement[377,389]
    expression: CallExpression[377,388]
      callee: Identifier[377,385] name="returned"
      arguments: Literal[386,387] value=0 raw="0"
  body[7]: ExpressionStatement[390,402]
    expression: CallExpression[390,401]
      callee: Identifier[390,398] name="returned"
      arguments: Literal[399,400] value=1 raw="1"
  body[8]: ExpressionStatement[403,412]
    expression: CallExpression[403,411]
      callee: Identifier[403,408] name="cased"
      arguments: Literal[409,410] value=0 raw="0"
  body[9]: ExpressionStatement[413,422]
    expression: CallExpression[413,421]
      callee: Identifier[413,418] name="cased"
      arguments: Literal[419,420] value=1 raw="1"
  body[10]: ExpressionStatement[423,447]
    expression: CallExpression[423,446]
      callee: MemberExpression[423,434]
        object: Identifier[423,430] name="console"
        property: Identifier[431,434] name="log"
      arguments: CallExpression[435,445]
        callee: MemberExpression[435,443]
          object: Identifier[435,438] name="log"
          property: Identifier[439,443] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function guarded(x) {
  function both() {
    log.push("first");
    log.push("second");
  }
  if (x) both();
}
function cased(x) {
  function both() {
    log.push("one");
    log.push("two");
  }
  switch (x) {
    case 1:
      both();
  }
}
function returned(x) {
  function both() {
    log.push("three");
    log.push("four");
  }
  if (!x) return;
  both();
}
guarded(0);
guarded(1);
returned(0);
returned(1);
cased(0);
cased(1);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function guarded(x){function both(){log.push("first");log.push("second")}if(x)both()}function cased(x){function both(){log.push("one");log.push("two")}switch(x){case 1:both()}}function returned(x){function both(){log.push("three");log.push("four")}if(!x)return;both()}guarded(0);guarded(1);returned(0);returned(1);cased(0);cased(1);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function guarded(x){if(x)log.push("first"),log.push("second")}function cased(x){if(x===1)log.push("one"),log.push("two")}function returned(x){if(x)log.push("three"),log.push("four")}guarded(0),guarded(1),returned(0),returned(1),cased(0),cased(1),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function guarded(x){if(x)log.push(`first`),log.push(`second`)}function cased(x){if(x===1)log.push(`one`),log.push(`two`)}function returned(x){if(x)log.push(`three`),log.push(`four`)}guarded(0),guarded(1),returned(0),returned(1),cased(0),cased(1),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function guarded(x) {
	function both() {
		log.push("first");
		log.push("second");
	}
	if (x) both();
}
function cased(x) {
	function both() {
		log.push("one");
		log.push("two");
	}
	switch (x) {
		case 1:
			both();
	}
}
function returned(x) {
	function both() {
		log.push("three");
		log.push("four");
	}
	if (!x) return;
	both();
}
guarded(0);
guarded(1);
returned(0);
returned(1);
cased(0);
cased(1);
console.log(log.join());

```
