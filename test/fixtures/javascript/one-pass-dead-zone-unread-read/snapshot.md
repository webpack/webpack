## tokenizes: tokens

```
comment[0,69|2,69|0,2]// comment[70,86|72,86|70,72]// ([87,88] function[88,96] ([97,98] )[98,99] {[100,101] function[103,111] name[112,113] ([113,114] )[114,115] {[116,117] return[120,126] name[127,128] +/-[129,130] num[131,132] ;[132,133] }[135,136] try[138,141] {[142,143] name[146,147] ([147,148] )[148,149] ;[149,150] name[153,160] .[160,161] name[161,164] ([164,165] string[165,175|166,174]="no throw" )[175,176] ;[176,177] }[179,180] catch[181,186] ([187,188] name[188,189] )[189,190] {[191,192] name[195,202] .[202,203] name[203,206] ([206,207] name[207,208] .[208,209] name[209,213] )[213,214] ;[214,215] }[217,218] const[220,225] name[226,227] =[228,229] num[230,231] ;[231,232] }[233,234] )[234,235] ([235,236] )[236,237] ;[237,238] comment[240,263|242,263|240,242]// ([264,265] function[265,273] ([274,275] )[275,276] {[277,278] function[280,288] name[289,290] ([290,291] )[291,292] {[293,294] return[297,303] name[304,305] +/-[306,307] num[308,309] ;[309,310] }[312,313] try[315,318] {[319,320] name[323,324] ([324,325] )[325,326] ;[326,327] name[330,337] .[337,338] name[338,341] ([341,342] string[342,352|343,351]="no throw" )[352,353] ;[353,354] }[356,357] catch[358,363] ([364,365] name[365,366] )[366,367] {[368,369] name[372,379] .[379,380] name[380,383] ([383,384] name[384,385] .[385,386] name[386,390] )[390,391] ;[391,392] }[394,395] name[397,400] name[401,402] =[403,404] num[405,406] ;[406,407] }[408,409] )[409,410] ([410,411] )[411,412] ;[412,413] comment[415,477|417,477|415,417]// ([478,479] function[479,487] ([488,489] )[489,490] {[491,492] function[494,502] name[503,504] ([504,505] )[505,506] {[507,508] return[511,517] name[518,519] +/-[520,521] num[522,523] ;[523,524] }[526,527] const[529,534] name[535,536] =[537,538] num[539,540] ;[540,541] name[543,544] ([544,545] )[545,546] ;[546,547] name[549,556] .[556,557] name[557,560] ([560,561] string[561,568|562,567]="after" ,[568,569] name[570,571] )[571,572] ;[572,573] }[574,575] )[575,576] ([576,577] )[577,578] ;[578,579] end=580
```

## parses: tree

```
Program[0,580] sourceType="module"
  body[0]: ExpressionStatement[87,238]
    expression: CallExpression[87,237]
      callee: FunctionExpression[88,234]
        body: BlockStatement[100,234]
          body[0]: FunctionDeclaration[103,136]
            id: Identifier[112,113] name="f"
            body: BlockStatement[116,136]
              body: ReturnStatement[120,133]
                argument: BinaryExpression[127,132] operator="+"
                  left: Identifier[127,128] name="x"
                  right: Literal[131,132] value=1 raw="1"
          body[1]: TryStatement[138,218]
            block: BlockStatement[142,180]
              body[0]: ExpressionStatement[146,150]
                expression: CallExpression[146,149]
                  callee: Identifier[146,147] name="f"
              body[1]: ExpressionStatement[153,177]
                expression: CallExpression[153,176]
                  callee: MemberExpression[153,164]
                    object: Identifier[153,160] name="console"
                    property: Identifier[161,164] name="log"
                  arguments: Literal[165,175] value="no throw" raw="\"no throw\""
            handler: CatchClause[181,218]
              param: Identifier[188,189] name="e"
              body: BlockStatement[191,218]
                body: ExpressionStatement[195,215]
                  expression: CallExpression[195,214]
                    callee: MemberExpression[195,206]
                      object: Identifier[195,202] name="console"
                      property: Identifier[203,206] name="log"
                    arguments: MemberExpression[207,213]
                      object: Identifier[207,208] name="e"
                      property: Identifier[209,213] name="name"
          body[2]: VariableDeclaration[220,232] kind="const"
            declarations: VariableDeclarator[226,231]
              id: Identifier[226,227] name="x"
              init: Literal[230,231] value=1 raw="1"
  body[1]: ExpressionStatement[264,413]
    expression: CallExpression[264,412]
      callee: FunctionExpression[265,409]
        body: BlockStatement[277,409]
          body[0]: FunctionDeclaration[280,313]
            id: Identifier[289,290] name="f"
            body: BlockStatement[293,313]
              body: ReturnStatement[297,310]
                argument: BinaryExpression[304,309] operator="+"
                  left: Identifier[304,305] name="y"
                  right: Literal[308,309] value=1 raw="1"
          body[1]: TryStatement[315,395]
            block: BlockStatement[319,357]
              body[0]: ExpressionStatement[323,327]
                expression: CallExpression[323,326]
                  callee: Identifier[323,324] name="f"
              body[1]: ExpressionStatement[330,354]
                expression: CallExpression[330,353]
                  callee: MemberExpression[330,341]
                    object: Identifier[330,337] name="console"
                    property: Identifier[338,341] name="log"
                  arguments: Literal[342,352] value="no throw" raw="\"no throw\""
            handler: CatchClause[358,395]
              param: Identifier[365,366] name="e"
              body: BlockStatement[368,395]
                body: ExpressionStatement[372,392]
                  expression: CallExpression[372,391]
                    callee: MemberExpression[372,383]
                      object: Identifier[372,379] name="console"
                      property: Identifier[380,383] name="log"
                    arguments: MemberExpression[384,390]
                      object: Identifier[384,385] name="e"
                      property: Identifier[386,390] name="name"
          body[2]: VariableDeclaration[397,407] kind="let"
            declarations: VariableDeclarator[401,406]
              id: Identifier[401,402] name="y"
              init: Literal[405,406] value=1 raw="1"
  body[2]: ExpressionStatement[478,579]
    expression: CallExpression[478,578]
      callee: FunctionExpression[479,575]
        body: BlockStatement[491,575]
          body[0]: FunctionDeclaration[494,527]
            id: Identifier[503,504] name="f"
            body: BlockStatement[507,527]
              body: ReturnStatement[511,524]
                argument: BinaryExpression[518,523] operator="+"
                  left: Identifier[518,519] name="z"
                  right: Literal[522,523] value=1 raw="1"
          body[1]: VariableDeclaration[529,541] kind="const"
            declarations: VariableDeclarator[535,540]
              id: Identifier[535,536] name="z"
              init: Literal[539,540] value=1 raw="1"
          body[2]: ExpressionStatement[543,547]
            expression: CallExpression[543,546]
              callee: Identifier[543,544] name="f"
          body[3]: ExpressionStatement[549,573]
            expression: CallExpression[549,572]
              callee: MemberExpression[549,560]
                object: Identifier[549,556] name="console"
                property: Identifier[557,560] name="log"
              arguments[0]: Literal[561,568] value="after" raw="\"after\""
              arguments[1]: Identifier[570,571] name="z"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    function f() {
      return x + 1;
    }
    try {
      f();
      console.log("no throw");
    } catch (e) {
      console.log(e.name);
    }
    const x = 1;
  }
)();
(
  function () {
    function f() {
      return y + 1;
    }
    try {
      f();
      console.log("no throw");
    } catch (e) {
      console.log(e.name);
    }
    let y = 1;
  }
)();
(
  function () {
    function f() {
      return z + 1;
    }
    const z = 1;
    f();
    console.log("after", z);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){function f(){return x+1}try{f();console.log("no throw")}catch(e){console.log(e.name)}const x=1})();(function(){function f(){return y+1}try{f();console.log("no throw")}catch(e){console.log(e.name)}let y=1})();(function(){function f(){return z+1}const z=1;f();console.log("after",z)})();
```

## prints {"mode":"minify","compress":{"toplevel":true,"pure_conversions":false},"mangle":false}: code

```
{try{x+1,console.log("no throw")}catch(e){console.log(e.name)}let x=1}{try{y+1,console.log("no throw")}catch(e){console.log(e.name)}let y=1}console.log("after",1);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
{try{x+1,console.log("no throw")}catch(e){console.log(e.name)}let x=1}{try{y+1,console.log("no throw")}catch(e){console.log(e.name)}let y=1}console.log("after",1);
```

## prints {"mode":"copy"}: code

```
// A closure called before a `const` it reads is declared throws, its
// value unread.
(function () {
	function f() {
		return x + 1;
	}
	try {
		f();
		console.log("no throw");
	} catch (e) {
		console.log(e.name);
	}
	const x = 1;
})();

// The same with `let`.
(function () {
	function f() {
		return y + 1;
	}
	try {
		f();
		console.log("no throw");
	} catch (e) {
		console.log(e.name);
	}
	let y = 1;
})();

// Called after the declaration, the unread call runs nothing.
(function () {
	function f() {
		return z + 1;
	}
	const z = 1;
	f();
	console.log("after", z);
})();

```
