## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] function[15,23] name[24,29] ([29,30] )[30,31] {[32,33] name[35,40] :[40,41] name[42,47] :[47,48] for[49,52] ([53,54] ;[54,55] ;[55,56] )[56,57] {[58,59] if[62,64] ([65,66] name[66,71] ++/--[71,73] </>/<=/>=[74,75] num[76,77] )[77,78] break[79,84] name[85,90] ;[90,91] name[94,101] .[101,102] name[102,105] ([105,106] name[106,111] )[111,112] ;[112,113] }[115,116] }[117,118] function[119,127] name[128,134] ([134,135] )[135,136] {[137,138] name[140,145] :[145,146] name[147,153] :[153,154] name[155,160] :[160,161] while[162,167] ([168,169] true[169,173] )[173,174] {[175,176] if[179,181] ([182,183] name[183,188] ++/--[188,190] </>/<=/>=[191,192] num[193,194] )[194,195] break[196,201] name[202,207] ;[207,208] name[211,218] .[218,219] name[219,222] ([222,223] name[223,228] )[228,229] ;[229,230] }[232,233] }[234,235] function[236,244] name[245,249] ([249,250] )[250,251] {[252,253] name[255,259] :[259,260] for[261,264] ([265,266] ;[266,267] ;[267,268] )[268,269] {[270,271] for[274,277] ([278,279] ;[279,280] ;[280,281] )[281,282] {[283,284] if[288,290] ([291,292] name[292,297] ++/--[297,299] </>/<=/>=[300,301] num[302,303] )[303,304] break[305,310] name[311,315] ;[315,316] name[320,327] .[327,328] name[328,331] ([331,332] name[332,337] )[337,338] ;[338,339] break[343,348] ;[348,349] }[352,353] }[355,356] }[357,358] name[359,364] ([364,365] )[365,366] ;[366,367] name[368,374] ([374,375] )[375,376] ;[376,377] name[378,382] ([382,383] )[383,384] ;[384,385] name[386,393] .[393,394] name[394,397] ([397,398] string[398,403|399,402]="end" ,[403,404] name[405,410] )[410,411] ;[411,412] end=413
```

## parses: tree

```
Program[0,413] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="count"
      init: Literal[12,13] value=0 raw="0"
  body[1]: FunctionDeclaration[15,118]
    id: Identifier[24,29] name="twice"
    body: BlockStatement[32,118]
      body: LabeledStatement[35,116]
        label: Identifier[35,40] name="outer"
        body: LabeledStatement[42,116]
          label: Identifier[42,47] name="inner"
          body: ForStatement[49,116]
            body: BlockStatement[58,116]
              body[0]: IfStatement[62,91]
                test: BinaryExpression[66,77] operator=">"
                  left: UpdateExpression[66,73] operator="++"
                    argument: Identifier[66,71] name="count"
                  right: Literal[76,77] value=3 raw="3"
                consequent: BreakStatement[79,91]
                  label: Identifier[85,90] name="outer"
              body[1]: ExpressionStatement[94,113]
                expression: CallExpression[94,112]
                  callee: MemberExpression[94,105]
                    object: Identifier[94,101] name="console"
                    property: Identifier[102,105] name="log"
                  arguments: Identifier[106,111] name="count"
  body[2]: FunctionDeclaration[119,235]
    id: Identifier[128,134] name="thrice"
    body: BlockStatement[137,235]
      body: LabeledStatement[140,233]
        label: Identifier[140,145] name="first"
        body: LabeledStatement[147,233]
          label: Identifier[147,153] name="second"
          body: LabeledStatement[155,233]
            label: Identifier[155,160] name="third"
            body: WhileStatement[162,233]
              test: Literal[169,173] value=true raw="true"
              body: BlockStatement[175,233]
                body[0]: IfStatement[179,208]
                  test: BinaryExpression[183,194] operator=">"
                    left: UpdateExpression[183,190] operator="++"
                      argument: Identifier[183,188] name="count"
                    right: Literal[193,194] value=6 raw="6"
                  consequent: BreakStatement[196,208]
                    label: Identifier[202,207] name="first"
                body[1]: ExpressionStatement[211,230]
                  expression: CallExpression[211,229]
                    callee: MemberExpression[211,222]
                      object: Identifier[211,218] name="console"
                      property: Identifier[219,222] name="log"
                    arguments: Identifier[223,228] name="count"
  body[3]: FunctionDeclaration[236,358]
    id: Identifier[245,249] name="kept"
    body: BlockStatement[252,358]
      body: LabeledStatement[255,356]
        label: Identifier[255,259] name="kept"
        body: ForStatement[261,356]
          body: BlockStatement[270,356]
            body: ForStatement[274,353]
              body: BlockStatement[283,353]
                body[0]: IfStatement[288,316]
                  test: BinaryExpression[292,303] operator=">"
                    left: UpdateExpression[292,299] operator="++"
                      argument: Identifier[292,297] name="count"
                    right: Literal[302,303] value=9 raw="9"
                  consequent: BreakStatement[305,316]
                    label: Identifier[311,315] name="kept"
                body[1]: ExpressionStatement[320,339]
                  expression: CallExpression[320,338]
                    callee: MemberExpression[320,331]
                      object: Identifier[320,327] name="console"
                      property: Identifier[328,331] name="log"
                    arguments: Identifier[332,337] name="count"
                body[2]: BreakStatement[343,349]
  body[4]: ExpressionStatement[359,367]
    expression: CallExpression[359,366]
      callee: Identifier[359,364] name="twice"
  body[5]: ExpressionStatement[368,377]
    expression: CallExpression[368,376]
      callee: Identifier[368,374] name="thrice"
  body[6]: ExpressionStatement[378,385]
    expression: CallExpression[378,384]
      callee: Identifier[378,382] name="kept"
  body[7]: ExpressionStatement[386,412]
    expression: CallExpression[386,411]
      callee: MemberExpression[386,397]
        object: Identifier[386,393] name="console"
        property: Identifier[394,397] name="log"
      arguments[0]: Literal[398,403] value="end" raw="\"end\""
      arguments[1]: Identifier[405,410] name="count"
```

## prints {"mode":"beautify"}: code

```
var count = 0;
function twice() {
  outer: inner: for (;;) {
    if (count++ > 3) break outer;
    console.log(count);
  }
}
function thrice() {
  first: second: third: while (true) {
    if (count++ > 6) break first;
    console.log(count);
  }
}
function kept() {
  kept: for (;;) {
    for (;;) {
      if (count++ > 9) break kept;
      console.log(count);
      break;
    }
  }
}
twice();
thrice();
kept();
console.log("end", count);
```

## prints {"mode":"minify"}: code

```
var count=0;function twice(){outer:inner:for(;;){if(count++>3)break outer;console.log(count)}}function thrice(){first:second:third:while(true){if(count++>6)break first;console.log(count)}}function kept(){kept:for(;;){for(;;){if(count++>9)break kept;console.log(count);break}}}twice();thrice();kept();console.log("end",count);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
for(var count=0;!(count++>3);)console.log(count);for(;!(count++>6);)console.log(count);kept:for(;;)for(;;){if(count++>9)break kept;console.log(count);break}console.log("end",count);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var count=0;function twice(){for(;!(count++>3);)console.log(count)}function thrice(){while(!(count++>6))console.log(count)}function kept(){kept:for(;;)for(;;){if(count++>9)break kept;console.log(count);break}}twice(),thrice(),kept(),console.log("end",count);
```

## prints {"mode":"copy"}: code

```
var count = 0;
function twice() {
	outer: inner: for (;;) {
		if (count++ > 3) break outer;
		console.log(count);
	}
}
function thrice() {
	first: second: third: while (true) {
		if (count++ > 6) break first;
		console.log(count);
	}
}
function kept() {
	kept: for (;;) {
		for (;;) {
			if (count++ > 9) break kept;
			console.log(count);
			break;
		}
	}
}
twice();
thrice();
kept();
console.log("end", count);

```
