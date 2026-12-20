## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] function[20,28] name[29,34] ([34,35] )[35,36] {[37,38] function[41,49] name[50,55] ([55,56] )[56,57] {[58,59] var[63,66] name[67,72] =[73,74] num[75,76] ;[76,77] while[81,86] ([87,88] name[88,95] .[95,96] name[96,99] ([99,100] name[100,105] )[105,106] &&[107,109] ++/--[110,112] name[112,117] </>/<=/>=[118,119] num[120,121] )[121,122] ;[122,123] }[126,127] name[130,135] ([135,136] num[136,137] )[137,138] ;[138,139] }[141,142] name[144,149] ([149,150] )[150,151] ;[151,152] function[154,162] name[163,169] ([169,170] )[170,171] {[172,173] function[176,184] name[185,190] ([190,191] )[191,192] {[193,194] var[198,201] name[202,207] =[208,209] num[210,211] ;[211,212] while[216,221] ([222,223] name[223,230] .[230,231] name[231,234] ([234,235] name[235,240] )[240,241] &&[242,244] ++/--[245,247] name[247,252] </>/<=/>=[253,254] num[255,256] )[256,257] ;[257,258] }[261,262] name[265,270] ([270,271] num[271,272] )[272,273] ;[273,274] }[276,277] name[279,285] ([285,286] )[286,287] ;[287,288] }[289,290] name[291,296] ([296,297] num[297,298] )[298,299] ;[299,300] end=301
```

## parses: tree

```
Program[0,301] sourceType="module"
  body[0]: FunctionDeclaration[0,290]
    id: Identifier[9,14] name="outer"
    body: BlockStatement[17,290]
      body[0]: FunctionDeclaration[20,142]
        id: Identifier[29,34] name="first"
        body: BlockStatement[37,142]
          body[0]: FunctionDeclaration[41,127]
            id: Identifier[50,55] name="inner"
            body: BlockStatement[58,127]
              body[0]: VariableDeclaration[63,77] kind="var"
                declarations: VariableDeclarator[67,76]
                  id: Identifier[67,72] name="count"
                  init: Literal[75,76] value=2 raw="2"
              body[1]: WhileStatement[81,123]
                test: LogicalExpression[88,121] operator="&&"
                  left: CallExpression[88,106]
                    callee: MemberExpression[88,99]
                      object: Identifier[88,95] name="console"
                      property: Identifier[96,99] name="log"
                    arguments: Identifier[100,105] name="count"
                  right: BinaryExpression[110,121] operator=">"
                    left: UpdateExpression[110,117] prefix operator="--"
                      argument: Identifier[112,117] name="count"
                    right: Literal[120,121] value=0 raw="0"
                body: EmptyStatement[122,123]
          body[1]: ExpressionStatement[130,139]
            expression: CallExpression[130,138]
              callee: Identifier[130,135] name="inner"
              arguments: Literal[136,137] value=0 raw="0"
      body[1]: ExpressionStatement[144,152]
        expression: CallExpression[144,151]
          callee: Identifier[144,149] name="first"
      body[2]: FunctionDeclaration[154,277]
        id: Identifier[163,169] name="second"
        body: BlockStatement[172,277]
          body[0]: FunctionDeclaration[176,262]
            id: Identifier[185,190] name="inner"
            body: BlockStatement[193,262]
              body[0]: VariableDeclaration[198,212] kind="var"
                declarations: VariableDeclarator[202,211]
                  id: Identifier[202,207] name="other"
                  init: Literal[210,211] value=2 raw="2"
              body[1]: WhileStatement[216,258]
                test: LogicalExpression[223,256] operator="&&"
                  left: CallExpression[223,241]
                    callee: MemberExpression[223,234]
                      object: Identifier[223,230] name="console"
                      property: Identifier[231,234] name="log"
                    arguments: Identifier[235,240] name="other"
                  right: BinaryExpression[245,256] operator=">"
                    left: UpdateExpression[245,252] prefix operator="--"
                      argument: Identifier[247,252] name="other"
                    right: Literal[255,256] value=0 raw="0"
                body: EmptyStatement[257,258]
          body[1]: ExpressionStatement[265,274]
            expression: CallExpression[265,273]
              callee: Identifier[265,270] name="inner"
              arguments: Literal[271,272] value=0 raw="0"
      body[3]: ExpressionStatement[279,288]
        expression: CallExpression[279,287]
          callee: Identifier[279,285] name="second"
  body[1]: ExpressionStatement[291,300]
    expression: CallExpression[291,299]
      callee: Identifier[291,296] name="outer"
      arguments: Literal[297,298] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function outer() {
  function first() {
    function inner() {
      var count = 2;
      while (console.log(count) && --count > 0) ;
    }
    inner(0);
  }
  first();
  function second() {
    function inner() {
      var other = 2;
      while (console.log(other) && --other > 0) ;
    }
    inner(0);
  }
  second();
}
outer(0);
```

## prints {"mode":"minify"}: code

```
function outer(){function first(){function inner(){var count=2;while(console.log(count)&&--count>0);}inner(0)}first();function second(){function inner(){var other=2;while(console.log(other)&&--other>0);}inner(0)}second()}outer(0);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
for(var n=2;console.log(n)&&--n>0;);for(var n=2;console.log(n)&&--n>0;);
```

## prints {"mode":"copy"}: code

```
function outer() {
	function first() {
		function inner() {
			var count = 2;
			while (console.log(count) && --count > 0);
		}
		inner(0);
	}
	first();
	function second() {
		function inner() {
			var other = 2;
			while (console.log(other) && --other > 0);
		}
		inner(0);
	}
	second();
}
outer(0);

```
