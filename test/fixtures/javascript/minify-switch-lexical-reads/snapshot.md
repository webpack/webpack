## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] switch[17,23] ([24,25] name[25,26] )[26,27] {[28,29] case[32,36] num[37,38] :[38,39] name[43,46] name[47,48] =[49,50] num[51,52] ;[52,53] case[56,60] num[61,62] :[62,63] try[67,70] {[71,72] name[77,78] ;[78,79] }[83,84] catch[85,90] ([91,92] name[92,93] )[93,94] {[95,96] name[101,108] .[108,109] name[109,112] ([112,113] string[113,118|114,117]="tdz" )[118,119] ;[119,120] }[124,125] }[127,128] }[129,130] name[131,132] ([132,133] num[133,134] )[134,135] ;[135,136] name[137,138] ([138,139] num[139,140] )[140,141] ;[141,142] function[144,152] name[153,164] ([164,165] name[165,166] )[166,167] {[168,169] switch[171,177] ([178,179] name[179,180] )[180,181] {[182,183] case[186,190] num[191,192] :[192,193] const[197,202] name[203,204] =[205,206] num[207,208] ;[208,209] case[212,216] num[217,218] :[218,219] try[223,226] {[227,228] if[233,235] ([236,237] name[237,238] )[238,239] name[240,247] .[247,248] name[248,251] ([251,252] string[252,265|253,264]="initialized" )[265,266] ;[266,267] }[271,272] catch[273,278] ([279,280] name[280,281] )[281,282] {[283,284] name[289,296] .[296,297] name[297,300] ([300,301] string[301,306|302,305]="tdz" )[306,307] ;[307,308] }[312,313] }[315,316] }[317,318] name[319,330] ([330,331] num[331,332] )[332,333] ;[333,334] name[335,346] ([346,347] num[347,348] )[348,349] ;[349,350] end=351
```

## parses: tree

```
Program[0,351] sourceType="module"
  body[0]: FunctionDeclaration[0,130]
    id: Identifier[9,10] name="c"
    params: Identifier[11,12] name="x"
    body: BlockStatement[14,130]
      body: SwitchStatement[17,128]
        discriminant: Identifier[25,26] name="x"
        cases[0]: SwitchCase[32,53]
          test: Literal[37,38] value=1 raw="1"
          consequent: VariableDeclaration[43,53] kind="let"
            declarations: VariableDeclarator[47,52]
              id: Identifier[47,48] name="z"
              init: Literal[51,52] value=6 raw="6"
        cases[1]: SwitchCase[56,125]
          test: Literal[61,62] value=2 raw="2"
          consequent: TryStatement[67,125]
            block: BlockStatement[71,84]
              body: ExpressionStatement[77,79]
                expression: Identifier[77,78] name="z"
            handler: CatchClause[85,125]
              param: Identifier[92,93] name="e"
              body: BlockStatement[95,125]
                body: ExpressionStatement[101,120]
                  expression: CallExpression[101,119]
                    callee: MemberExpression[101,112]
                      object: Identifier[101,108] name="console"
                      property: Identifier[109,112] name="log"
                    arguments: Literal[113,118] value="tdz" raw="\"tdz\""
  body[1]: ExpressionStatement[131,136]
    expression: CallExpression[131,135]
      callee: Identifier[131,132] name="c"
      arguments: Literal[133,134] value=2 raw="2"
  body[2]: ExpressionStatement[137,142]
    expression: CallExpression[137,141]
      callee: Identifier[137,138] name="c"
      arguments: Literal[139,140] value=1 raw="1"
  body[3]: FunctionDeclaration[144,318]
    id: Identifier[153,164] name="conditional"
    params: Identifier[165,166] name="x"
    body: BlockStatement[168,318]
      body: SwitchStatement[171,316]
        discriminant: Identifier[179,180] name="x"
        cases[0]: SwitchCase[186,209]
          test: Literal[191,192] value=1 raw="1"
          consequent: VariableDeclaration[197,209] kind="const"
            declarations: VariableDeclarator[203,208]
              id: Identifier[203,204] name="z"
              init: Literal[207,208] value=6 raw="6"
        cases[1]: SwitchCase[212,313]
          test: Literal[217,218] value=2 raw="2"
          consequent: TryStatement[223,313]
            block: BlockStatement[227,272]
              body: IfStatement[233,267]
                test: Identifier[237,238] name="z"
                consequent: ExpressionStatement[240,267]
                  expression: CallExpression[240,266]
                    callee: MemberExpression[240,251]
                      object: Identifier[240,247] name="console"
                      property: Identifier[248,251] name="log"
                    arguments: Literal[252,265] value="initialized" raw="\"initialized\""
            handler: CatchClause[273,313]
              param: Identifier[280,281] name="e"
              body: BlockStatement[283,313]
                body: ExpressionStatement[289,308]
                  expression: CallExpression[289,307]
                    callee: MemberExpression[289,300]
                      object: Identifier[289,296] name="console"
                      property: Identifier[297,300] name="log"
                    arguments: Literal[301,306] value="tdz" raw="\"tdz\""
  body[4]: ExpressionStatement[319,334]
    expression: CallExpression[319,333]
      callee: Identifier[319,330] name="conditional"
      arguments: Literal[331,332] value=2 raw="2"
  body[5]: ExpressionStatement[335,350]
    expression: CallExpression[335,349]
      callee: Identifier[335,346] name="conditional"
      arguments: Literal[347,348] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function c(x) {
  switch (x) {
    case 1:
      let z = 6;
    case 2:
      try {
        z;
      } catch (e) {
        console.log("tdz");
      }
  }
}
c(2);
c(1);

function conditional(x) {
  switch (x) {
    case 1:
      const z = 6;
    case 2:
      try {
        if (z) console.log("initialized");
      } catch (e) {
        console.log("tdz");
      }
  }
}
conditional(2);
conditional(1);
```

## prints {"mode":"minify"}: code

```
function c(x){switch(x){case 1:let z=6;case 2:try{z}catch(e){console.log("tdz")}}}c(2);c(1);function conditional(x){switch(x){case 1:const z=6;case 2:try{if(z)console.log("initialized")}catch(e){console.log("tdz")}}}conditional(2);conditional(1);
```

## prints {"mode":"minify","compress":{"unused":false,"pure_conversions":false},"sourceType":"script","mangle":false}: code

```
function c(x){switch(x){case 1:let z=6;case 2:try{z}catch(e){console.log("tdz")}}}c(2),c(1);function conditional(x){switch(x){case 1:let z=6;case 2:try{z&&console.log("initialized")}catch(e){console.log("tdz")}}}conditional(2),conditional(1);
```

## prints {"mode":"minify","compress":{"pure_conversions":false},"sourceType":"script","mangle":false}: code

```
function c(x){switch(x){case 1:let z=6;case 2:try{z}catch(e){console.log("tdz")}}}c(2),c(1);function conditional(x){switch(x){case 1:let z=6;case 2:try{z&&console.log("initialized")}catch(e){console.log("tdz")}}}conditional(2),conditional(1);
```

## prints {"mode":"copy"}: code

```
function c(x) {
	switch (x) {
		case 1:
			let z = 6;
		case 2:
			try {
				z;
			} catch (e) {
				console.log("tdz");
			}
	}
}
c(2);
c(1);

function conditional(x) {
	switch (x) {
		case 1:
			const z = 6;
		case 2:
			try {
				if (z) console.log("initialized");
			} catch (e) {
				console.log("tdz");
			}
	}
}
conditional(2);
conditional(1);

```
