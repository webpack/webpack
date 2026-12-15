## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[16,24] name[25,26] ([26,27] name[27,32] )[32,33] {[34,35] name[38,42] ([42,43] )[43,44] ;[44,45] return[48,54] name[55,60] ;[60,61] }[63,64] function[66,74] name[75,77] ([77,78] name[78,83] )[83,84] {[85,86] name[89,93] ([93,94] )[94,95] ;[95,96] return[99,105] name[106,111] ;[111,112] }[114,115] function[117,125] name[126,127] ([127,128] name[128,129] )[129,130] {[131,132] const[135,140] name[141,142] =[143,144] name[145,146] .[146,147] name[147,148] ;[148,149] if[152,154] ([155,156] name[156,159] ([159,160] )[160,161] ==/!=/===/!==[162,165] num[166,169] &&[170,172] !/~[173,174] name[174,175] .[175,176] name[176,177] )[177,178] {[179,180] return[184,190] name[191,192] ([192,193] name[193,194] )[194,195] ;[195,196] }[199,200] else[201,205] {[206,207] return[211,217] name[218,219] ;[219,220] }[223,224] }[226,227] function[229,237] name[238,239] ([239,240] name[240,241] )[241,242] {[243,244] const[247,252] name[253,254] =[255,256] name[257,258] .[258,259] name[259,260] ;[260,261] if[264,266] ([267,268] name[268,271] ([271,272] )[272,273] ==/!=/===/!==[274,277] num[278,281] &&[282,284] !/~[285,286] name[286,287] .[287,288] name[288,289] )[289,290] {[291,292] throw[296,301] name[302,304] ([304,305] name[305,306] )[306,307] ;[307,308] }[311,312] else[313,317] {[318,319] throw[323,328] name[329,330] ;[330,331] }[334,335] }[337,338] function[340,348] name[349,353] ([353,354] )[354,355] {[356,357] }[357,358] function[360,368] name[369,372] ([372,373] )[373,374] {[375,376] return[379,385] num[386,389] ;[389,390] }[392,393] name[395,402] .[402,403] name[403,406] ([406,407] name[407,408] ([408,409] {[409,410] name[411,412] :[412,413] num[414,415] }[416,417] )[417,418] ,[418,419] name[420,421] ([421,422] {[422,423] name[424,425] :[425,426] num[427,428] ,[428,429] name[430,431] :[431,432] num[433,434] }[435,436] )[436,437] )[437,438] ;[438,439] try[441,444] {[445,446] name[449,450] ([450,451] {[451,452] name[453,454] :[454,455] num[456,457] }[458,459] )[459,460] ;[460,461] }[463,464] catch[465,470] ([471,472] name[472,473] )[473,474] {[475,476] name[479,486] .[486,487] name[487,490] ([490,491] name[491,492] )[492,493] ;[493,494] }[496,497] }[498,499] )[499,500] ([500,501] )[501,502] ;[502,503] end=504
```

## parses: tree

```
Program[0,504] sourceType="module"
  body: ExpressionStatement[0,503]
    expression: CallExpression[0,502]
      callee: FunctionExpression[1,499]
        body: BlockStatement[13,499]
          body[0]: FunctionDeclaration[16,64]
            id: Identifier[25,26] name="g"
            params: Identifier[27,32] name="value"
            body: BlockStatement[34,64]
              body[0]: ExpressionStatement[38,45]
                expression: CallExpression[38,44]
                  callee: Identifier[38,42] name="next"
              body[1]: ReturnStatement[48,61]
                argument: Identifier[55,60] name="value"
          body[1]: FunctionDeclaration[66,115]
            id: Identifier[75,77] name="g2"
            params: Identifier[78,83] name="value"
            body: BlockStatement[85,115]
              body[0]: ExpressionStatement[89,96]
                expression: CallExpression[89,95]
                  callee: Identifier[89,93] name="next"
              body[1]: ReturnStatement[99,112]
                argument: Identifier[106,111] name="value"
          body[2]: FunctionDeclaration[117,227]
            id: Identifier[126,127] name="f"
            params: Identifier[128,129] name="t"
            body: BlockStatement[131,227]
              body[0]: VariableDeclaration[135,149] kind="const"
                declarations: VariableDeclarator[141,148]
                  id: Identifier[141,142] name="k"
                  init: MemberExpression[145,148]
                    object: Identifier[145,146] name="t"
                    property: Identifier[147,148] name="y"
              body[1]: IfStatement[152,224]
                test: LogicalExpression[156,177] operator="&&"
                  left: BinaryExpression[156,169] operator="==="
                    left: CallExpression[156,161]
                      callee: Identifier[156,159] name="tok"
                    right: Literal[166,169] value=142 raw="142"
                  right: UnaryExpression[173,177] prefix operator="!"
                    argument: MemberExpression[174,177]
                      object: Identifier[174,175] name="t"
                      property: Identifier[176,177] name="x"
                consequent: BlockStatement[179,200]
                  body: ReturnStatement[184,196]
                    argument: CallExpression[191,195]
                      callee: Identifier[191,192] name="g"
                      arguments: Identifier[193,194] name="k"
                alternate: BlockStatement[206,224]
                  body: ReturnStatement[211,220]
                    argument: Identifier[218,219] name="k"
          body[3]: FunctionDeclaration[229,338]
            id: Identifier[238,239] name="h"
            params: Identifier[240,241] name="t"
            body: BlockStatement[243,338]
              body[0]: VariableDeclaration[247,261] kind="const"
                declarations: VariableDeclarator[253,260]
                  id: Identifier[253,254] name="k"
                  init: MemberExpression[257,260]
                    object: Identifier[257,258] name="t"
                    property: Identifier[259,260] name="y"
              body[1]: IfStatement[264,335]
                test: LogicalExpression[268,289] operator="&&"
                  left: BinaryExpression[268,281] operator="==="
                    left: CallExpression[268,273]
                      callee: Identifier[268,271] name="tok"
                    right: Literal[278,281] value=142 raw="142"
                  right: UnaryExpression[285,289] prefix operator="!"
                    argument: MemberExpression[286,289]
                      object: Identifier[286,287] name="t"
                      property: Identifier[288,289] name="x"
                consequent: BlockStatement[291,312]
                  body: ThrowStatement[296,308]
                    argument: CallExpression[302,307]
                      callee: Identifier[302,304] name="g2"
                      arguments: Identifier[305,306] name="k"
                alternate: BlockStatement[318,335]
                  body: ThrowStatement[323,331]
                    argument: Identifier[329,330] name="k"
          body[4]: FunctionDeclaration[340,358]
            id: Identifier[349,353] name="next"
            body: BlockStatement[356,358]
          body[5]: FunctionDeclaration[360,393]
            id: Identifier[369,372] name="tok"
            body: BlockStatement[375,393]
              body: ReturnStatement[379,390]
                argument: Literal[386,389] value=142 raw="142"
          body[6]: ExpressionStatement[395,439]
            expression: CallExpression[395,438]
              callee: MemberExpression[395,406]
                object: Identifier[395,402] name="console"
                property: Identifier[403,406] name="log"
              arguments[0]: CallExpression[407,418]
                callee: Identifier[407,408] name="f"
                arguments: ObjectExpression[409,417]
                  properties: Property[411,415] kind="init"
                    key: Identifier[411,412] name="y"
                    value: Literal[414,415] value=1 raw="1"
              arguments[1]: CallExpression[420,437]
                callee: Identifier[420,421] name="f"
                arguments: ObjectExpression[422,436]
                  properties[0]: Property[424,428] kind="init"
                    key: Identifier[424,425] name="x"
                    value: Literal[427,428] value=1 raw="1"
                  properties[1]: Property[430,434] kind="init"
                    key: Identifier[430,431] name="y"
                    value: Literal[433,434] value=2 raw="2"
          body[7]: TryStatement[441,497]
            block: BlockStatement[445,464]
              body: ExpressionStatement[449,461]
                expression: CallExpression[449,460]
                  callee: Identifier[449,450] name="h"
                  arguments: ObjectExpression[451,459]
                    properties: Property[453,457] kind="init"
                      key: Identifier[453,454] name="y"
                      value: Literal[456,457] value=3 raw="3"
            handler: CatchClause[465,497]
              param: Identifier[472,473] name="e"
              body: BlockStatement[475,497]
                body: ExpressionStatement[479,494]
                  expression: CallExpression[479,493]
                    callee: MemberExpression[479,490]
                      object: Identifier[479,486] name="console"
                      property: Identifier[487,490] name="log"
                    arguments: Identifier[491,492] name="e"
```

## prints {"mode":"beautify"}: code

```
(
  function() {
    function g(value) {
      next();
      return value;
    }
    function g2(value) {
      next();
      return value;
    }
    function f(t) {
      const k = t.y;
      if (tok() === 142 && !t.x) {
        return g(k);
      } else {
        return k;
      }
    }
    function h(t) {
      const k = t.y;
      if (tok() === 142 && !t.x) {
        throw g2(k);
      } else {
        throw k;
      }
    }
    function next() {}
    function tok() {
      return 142;
    }
    console.log(f({ y: 1 }), f({ x: 1, y: 2 }));
    try {
      h({ y: 3 });
    } catch (e) {
      console.log(e);
    }
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){function g(value){next();return value}function g2(value){next();return value}function f(t){const k=t.y;if(tok()===142&&!t.x){return g(k)}else{return k}}function h(t){const k=t.y;if(tok()===142&&!t.x){throw g2(k)}else{throw k}}function next(){}function tok(){return 142}console.log(f({y:1}),f({x:1,y:2}));try{h({y:3})}catch(e){console.log(e)}})();
```

## prints {"mode":"minify","compress":{},"ecma":2020,"mangle":false}: code

```
(function(){function f(t){let k=t.y;return!t.x,k}console.log(f({y:1}),f({x:1,y:2}));try{(function(t){let k=t.y;throw!t.x,k})({y:3})}catch(e){console.log(e)}})();
```

## prints {"mode":"copy"}: code

```
(function () {
	function g(value) {
		next();
		return value;
	}
	function g2(value) {
		next();
		return value;
	}
	function f(t) {
		const k = t.y;
		if (tok() === 142 && !t.x) {
			return g(k);
		} else {
			return k;
		}
	}
	function h(t) {
		const k = t.y;
		if (tok() === 142 && !t.x) {
			throw g2(k);
		} else {
			throw k;
		}
	}
	function next() {}
	function tok() {
		return 142;
	}
	console.log(f({ y: 1 }), f({ x: 1, y: 2 }));
	try {
		h({ y: 3 });
	} catch (e) {
		console.log(e);
	}
})();

```
