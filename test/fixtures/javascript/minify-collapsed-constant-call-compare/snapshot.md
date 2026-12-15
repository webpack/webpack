## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[16,24] name[25,30] ([30,31] name[31,36] )[36,37] {[38,39] return[42,48] true[49,53] ;[53,54] }[56,57] function[59,67] name[68,74] ([74,75] name[75,80] )[80,81] {[82,83] try[86,89] {[90,91] var[95,98] name[99,106] =[107,108] name[109,114] ([114,115] name[115,120] )[120,121] ;[121,122] if[126,128] ([129,130] name[130,137] ==/!=/===/!==[138,141] false[142,147] )[147,148] return[149,155] ;[155,156] name[160,167] .[167,168] name[168,171] ([171,172] name[172,177] )[177,178] ;[178,179] }[182,183] catch[184,189] ([190,191] name[191,196] )[196,197] {[198,199] name[203,210] .[210,211] name[211,214] ([214,215] string[215,223|216,222]="caught" )[223,224] ;[224,225] }[228,229] }[231,232] name[234,240] ([240,241] string[241,249|242,248]="logged" )[249,250] ;[250,251] name[253,259] ([259,260] string[260,267|261,266]="again" )[267,268] ;[268,269] }[270,271] )[271,272] ([272,273] )[273,274] ;[274,275] end=276
```

## parses: tree

```
Program[0,276] sourceType="module"
  body: ExpressionStatement[0,275]
    expression: CallExpression[0,274]
      callee: FunctionExpression[1,271]
        body: BlockStatement[13,271]
          body[0]: FunctionDeclaration[16,57]
            id: Identifier[25,30] name="allow"
            params: Identifier[31,36] name="value"
            body: BlockStatement[38,57]
              body: ReturnStatement[42,54]
                argument: Literal[49,53] value=true raw="true"
          body[1]: FunctionDeclaration[59,232]
            id: Identifier[68,74] name="report"
            params: Identifier[75,80] name="value"
            body: BlockStatement[82,232]
              body: TryStatement[86,229]
                block: BlockStatement[90,183]
                  body[0]: VariableDeclaration[95,122] kind="var"
                    declarations: VariableDeclarator[99,121]
                      id: Identifier[99,106] name="allowed"
                      init: CallExpression[109,121]
                        callee: Identifier[109,114] name="allow"
                        arguments: Identifier[115,120] name="value"
                  body[1]: IfStatement[126,156]
                    test: BinaryExpression[130,147] operator="==="
                      left: Identifier[130,137] name="allowed"
                      right: Literal[142,147] value=false raw="false"
                    consequent: ReturnStatement[149,156]
                  body[2]: ExpressionStatement[160,179]
                    expression: CallExpression[160,178]
                      callee: MemberExpression[160,171]
                        object: Identifier[160,167] name="console"
                        property: Identifier[168,171] name="log"
                      arguments: Identifier[172,177] name="value"
                handler: CatchClause[184,229]
                  param: Identifier[191,196] name="error"
                  body: BlockStatement[198,229]
                    body: ExpressionStatement[203,225]
                      expression: CallExpression[203,224]
                        callee: MemberExpression[203,214]
                          object: Identifier[203,210] name="console"
                          property: Identifier[211,214] name="log"
                        arguments: Literal[215,223] value="caught" raw="\"caught\""
          body[2]: ExpressionStatement[234,251]
            expression: CallExpression[234,250]
              callee: Identifier[234,240] name="report"
              arguments: Literal[241,249] value="logged" raw="\"logged\""
          body[3]: ExpressionStatement[253,269]
            expression: CallExpression[253,268]
              callee: Identifier[253,259] name="report"
              arguments: Literal[260,267] value="again" raw="\"again\""
```

## prints {"mode":"beautify"}: code

```
(
  function() {
    function allow(value) {
      return true;
    }
    function report(value) {
      try {
        var allowed = allow(value);
        if (allowed === false) return;
        console.log(value);
      } catch (error) {
        console.log("caught");
      }
    }
    report("logged");
    report("again");
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){function allow(value){return true}function report(value){try{var allowed=allow(value);if(allowed===false)return;console.log(value)}catch(error){console.log("caught")}}report("logged");report("again")})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(function(){function report(value){try{console.log(value)}catch(error){console.log("caught")}}report("logged"),report("again")})();
```

## prints {"mode":"copy"}: code

```
(function () {
	function allow(value) {
		return true;
	}
	function report(value) {
		try {
			var allowed = allow(value);
			if (allowed === false) return;
			console.log(value);
		} catch (error) {
			console.log("caught");
		}
	}
	report("logged");
	report("again");
})();

```
