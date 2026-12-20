## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] )[17,18] {[19,20] try[22,25] {[26,27] throw[30,35] num[36,37] ;[37,38] }[40,41] catch[42,47] ([48,49] name[49,54] )[54,55] {[56,57] while[60,65] ([66,67] num[67,68] )[68,69] {[70,71] try[75,78] {[79,80] throw[85,90] num[91,92] ;[92,93] }[97,98] catch[99,104] ([105,106] name[106,111] )[111,112] {[113,114] var[119,122] name[123,128] ;[128,129] }[133,134] }[137,138] name[141,146] =[147,148] num[149,150] ;[150,151] name[154,161] .[161,162] name[162,165] ([165,166] name[166,171] )[171,172] ;[172,173] }[175,176] return[178,184] name[185,190] ;[190,191] }[192,193] name[194,201] .[201,202] name[202,205] ([205,206] name[206,213] ([213,214] )[214,215] )[215,216] ;[216,217] function[218,226] name[227,235] ([235,236] name[236,240] )[240,241] {[242,243] try[245,248] {[249,250] throw[253,258] num[259,260] ;[260,261] }[263,264] catch[265,270] ([271,272] name[272,277] )[277,278] {[279,280] while[283,288] ([289,290] name[290,294] ([294,295] )[295,296] )[296,297] {[298,299] var[303,306] name[307,312] =[313,314] num[315,316] ;[316,317] name[321,328] .[328,329] name[329,332] ([332,333] name[333,338] )[338,339] ;[339,340] break[344,349] ;[349,350] }[353,354] name[357,362] =[363,364] num[365,366] ;[366,367] name[370,377] .[377,378] name[378,381] ([381,382] name[382,387] )[387,388] ;[388,389] }[391,392] return[394,400] name[401,406] ;[406,407] }[408,409] name[410,417] .[417,418] name[418,421] ([421,422] name[422,430] ([430,431] ([431,432] )[432,433] =>[434,436] true[437,441] )[441,442] )[442,443] ;[443,444] end=445
```

## parses: tree

```
Program[0,445] sourceType="module"
  body[0]: FunctionDeclaration[0,193]
    id: Identifier[9,16] name="catches"
    body: BlockStatement[19,193]
      body[0]: TryStatement[22,176]
        block: BlockStatement[26,41]
          body: ThrowStatement[30,38]
            argument: Literal[36,37] value=0 raw="0"
        handler: CatchClause[42,176]
          param: Identifier[49,54] name="value"
          body: BlockStatement[56,176]
            body[0]: WhileStatement[60,138]
              test: Literal[67,68] value=0 raw="0"
              body: BlockStatement[70,138]
                body: TryStatement[75,134]
                  block: BlockStatement[79,98]
                    body: ThrowStatement[85,93]
                      argument: Literal[91,92] value=1 raw="1"
                  handler: CatchClause[99,134]
                    param: Identifier[106,111] name="value"
                    body: BlockStatement[113,134]
                      body: VariableDeclaration[119,129] kind="var"
                        declarations: VariableDeclarator[123,128]
                          id: Identifier[123,128] name="value"
            body[1]: ExpressionStatement[141,151]
              expression: AssignmentExpression[141,150] operator="="
                left: Identifier[141,146] name="value"
                right: Literal[149,150] value=2 raw="2"
            body[2]: ExpressionStatement[154,173]
              expression: CallExpression[154,172]
                callee: MemberExpression[154,165]
                  object: Identifier[154,161] name="console"
                  property: Identifier[162,165] name="log"
                arguments: Identifier[166,171] name="value"
      body[1]: ReturnStatement[178,191]
        argument: Identifier[185,190] name="value"
  body[1]: ExpressionStatement[194,217]
    expression: CallExpression[194,216]
      callee: MemberExpression[194,205]
        object: Identifier[194,201] name="console"
        property: Identifier[202,205] name="log"
      arguments: CallExpression[206,215]
        callee: Identifier[206,213] name="catches"
  body[2]: FunctionDeclaration[218,409]
    id: Identifier[227,235] name="liveLoop"
    params: Identifier[236,240] name="flag"
    body: BlockStatement[242,409]
      body[0]: TryStatement[245,392]
        block: BlockStatement[249,264]
          body: ThrowStatement[253,261]
            argument: Literal[259,260] value=0 raw="0"
        handler: CatchClause[265,392]
          param: Identifier[272,277] name="value"
          body: BlockStatement[279,392]
            body[0]: WhileStatement[283,354]
              test: CallExpression[290,296]
                callee: Identifier[290,294] name="flag"
              body: BlockStatement[298,354]
                body[0]: VariableDeclaration[303,317] kind="var"
                  declarations: VariableDeclarator[307,316]
                    id: Identifier[307,312] name="value"
                    init: Literal[315,316] value=3 raw="3"
                body[1]: ExpressionStatement[321,340]
                  expression: CallExpression[321,339]
                    callee: MemberExpression[321,332]
                      object: Identifier[321,328] name="console"
                      property: Identifier[329,332] name="log"
                    arguments: Identifier[333,338] name="value"
                body[2]: BreakStatement[344,350]
            body[1]: ExpressionStatement[357,367]
              expression: AssignmentExpression[357,366] operator="="
                left: Identifier[357,362] name="value"
                right: Literal[365,366] value=2 raw="2"
            body[2]: ExpressionStatement[370,389]
              expression: CallExpression[370,388]
                callee: MemberExpression[370,381]
                  object: Identifier[370,377] name="console"
                  property: Identifier[378,381] name="log"
                arguments: Identifier[382,387] name="value"
      body[1]: ReturnStatement[394,407]
        argument: Identifier[401,406] name="value"
  body[3]: ExpressionStatement[410,444]
    expression: CallExpression[410,443]
      callee: MemberExpression[410,421]
        object: Identifier[410,417] name="console"
        property: Identifier[418,421] name="log"
      arguments: CallExpression[422,442]
        callee: Identifier[422,430] name="liveLoop"
        arguments: ArrowFunctionExpression[431,441] expression
          body: Literal[437,441] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
function catches() {
  try {
    throw 0;
  } catch (value) {
    while (0) {
      try {
        throw 1;
      } catch (value) {
        var value;
      }
    }
    value = 2;
    console.log(value);
  }
  return value;
}
console.log(catches());
function liveLoop(flag) {
  try {
    throw 0;
  } catch (value) {
    while (flag()) {
      var value = 3;
      console.log(value);
      break;
    }
    value = 2;
    console.log(value);
  }
  return value;
}
console.log(liveLoop(() => true));
```

## prints {"mode":"minify"}: code

```
function catches(){try{throw 0}catch(value){while(0){try{throw 1}catch(value){var value}}value=2;console.log(value)}return value}console.log(catches());function liveLoop(flag){try{throw 0}catch(value){while(flag()){var value=3;console.log(value);break}value=2;console.log(value)}return value}console.log(liveLoop(()=>true));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function catches(){try{throw 0}catch(value){var value=2;console.log(value)}return value}console.log(catches());function liveLoop(flag){try{throw 0}catch(value){for(;flag();){var value=3;console.log(value);break}value=2,console.log(value)}return value}console.log(liveLoop(()=>!0));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function catches(){try{throw 0}catch(l){var l=2;console.log(l)}return l}console.log(catches());function liveLoop(l){try{throw 0}catch(e){for(;l();){var e=3;console.log(e);break}e=2,console.log(e)}return e}console.log(liveLoop(()=>!0));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(function(){try{throw 0}catch(value){var value=2;console.log(value)}return value}()),console.log(function(flag){try{throw 0}catch(value){for(;flag();){var value=3;console.log(value);break}value=2,console.log(value)}return value}(()=>!0));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
console.log(function(){try{throw 0}catch(l){var l=2;console.log(l)}return l}()),console.log(function(l){try{throw 0}catch(e){for(;l();){var e=3;console.log(e);break}e=2,console.log(e)}return e}(()=>!0));
```

## prints {"mode":"copy"}: code

```
function catches() {
	try {
		throw 0;
	} catch (value) {
		while (0) {
			try {
				throw 1;
			} catch (value) {
				var value;
			}
		}
		value = 2;
		console.log(value);
	}
	return value;
}
console.log(catches());
function liveLoop(flag) {
	try {
		throw 0;
	} catch (value) {
		while (flag()) {
			var value = 3;
			console.log(value);
			break;
		}
		value = 2;
		console.log(value);
	}
	return value;
}
console.log(liveLoop(() => true));

```
