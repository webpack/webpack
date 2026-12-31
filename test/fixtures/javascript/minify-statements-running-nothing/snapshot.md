## tokenizes: tokens

```
comment[0,50|2,50|0,2]// export[51,57] function[58,66] name[67,74] ([74,75] name[75,80] ,[80,81] name[82,87] )[87,88] {[89,90] for[92,95] ([96,97] const[97,102] name[103,107] name[108,110] name[111,116] )[116,117] {[118,119] if[122,124] ([125,126] name[126,131] ([131,132] name[132,136] )[136,137] )[137,138] continue[139,147] ;[147,148] switch[151,157] ([158,159] void[159,163] num[164,165] )[165,166] {[167,168] case[172,176] num[177,178] :[178,179] continue[184,192] ;[192,193] }[196,197] }[199,200] }[201,202] comment[203,247|205,247|203,205]// !/~[248,249] ([249,250] function[250,258] ([259,260] )[260,261] {[262,263] var[265,268] name[269,270] ;[270,271] if[273,275] ([276,277] ([277,278] name[278,279] =[280,281] num[282,283] )[283,284] )[284,285] {[286,287] }[289,290] }[291,292] )[292,293] ([293,294] )[294,295] ;[295,296] name[297,304] .[304,305] name[305,308] ([308,309] string[309,316|310,315]="after" )[316,317] ;[317,318] end=319
```

## parses: tree

```
Program[0,319] sourceType="module"
  body[0]: ExportNamedDeclaration[51,202]
    declaration: FunctionDeclaration[58,202]
      id: Identifier[67,74] name="guarded"
      params[0]: Identifier[75,80] name="items"
      params[1]: Identifier[82,87] name="skips"
      body: BlockStatement[89,202]
        body: ForOfStatement[92,200]
          left: VariableDeclaration[97,107] kind="const"
            declarations: VariableDeclarator[103,107]
              id: Identifier[103,107] name="item"
          right: Identifier[111,116] name="items"
          body: BlockStatement[118,200]
            body[0]: IfStatement[122,148]
              test: CallExpression[126,137]
                callee: Identifier[126,131] name="skips"
                arguments: Identifier[132,136] name="item"
              consequent: ContinueStatement[139,148]
            body[1]: SwitchStatement[151,197]
              discriminant: UnaryExpression[159,165] prefix operator="void"
                argument: Literal[164,165] value=0 raw="0"
              cases: SwitchCase[172,193]
                test: Literal[177,178] value=1 raw="1"
                consequent: ContinueStatement[184,193]
  body[1]: ExpressionStatement[248,296]
    expression: UnaryExpression[248,295] prefix operator="!"
      argument: CallExpression[249,295]
        callee: FunctionExpression[250,292]
          body: BlockStatement[262,292]
            body[0]: VariableDeclaration[265,271] kind="var"
              declarations: VariableDeclarator[269,270]
                id: Identifier[269,270] name="a"
            body[1]: IfStatement[273,290]
              test: AssignmentExpression[278,283] operator="="
                left: Identifier[278,279] name="a"
                right: Literal[282,283] value=2 raw="2"
              consequent: BlockStatement[286,290]
  body[2]: ExpressionStatement[297,318]
    expression: CallExpression[297,317]
      callee: MemberExpression[297,308]
        object: Identifier[297,304] name="console"
        property: Identifier[305,308] name="log"
      arguments: Literal[309,316] value="after" raw="\"after\""
```

## prints {"mode":"beautify"}: code

```
export function guarded(items, skips) {
  for (const item of items) {
    if (skips(item)) continue;
    switch (void 0) {
      case 1:
        continue;
    }
  }
}
!function () {
  var a;
  if (a = 2) {}
}();
console.log("after");
```

## prints {"mode":"minify"}: code

```
export function guarded(items,skips){for(const item of items){if(skips(item))continue;switch(void 0){case 1:continue}}}!function(){var a;if(a=2){}}();console.log("after");
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
export function guarded(i,o){for(let t of i)o(t)}console.log("after");
```

## prints {"mode":"copy"}: code

```
// The `switch` a guard comes before runs nothing.
export function guarded(items, skips) {
	for (const item of items) {
		if (skips(item)) continue;
		switch (void 0) {
			case 1:
				continue;
		}
	}
}
// The one call of the program runs nothing.
!(function () {
	var a;
	if ((a = 2)) {
	}
})();
console.log("after");

```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":false,"check":{"fixture":"actualCalls"}}: code

```
export function guarded(items,skips){for(let item of items)skips(item)}console.log("after");
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":false,"check":{"fixture":"actualCalls"}}: check

```
{"profiles":32,"actualScript":14,"actualModule":18,"recovered":true}
```
