## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,23] )[23,24] {[25,26] const[28,33] name[34,37] =[38,39] [[40,41] ][41,42] ;[42,43] for[45,48] ([49,50] const[50,55] name[56,61] name[62,64] name[65,71] )[71,72] {[73,74] if[77,79] ([80,81] name[81,86] ==/!=/===/!==[87,90] num[91,92] )[92,93] {[94,95] const[99,104] name[105,109] =[110,111] string[112,117|113,116]="one" ;[117,118] name[122,125] .[125,126] name[126,130] ([130,131] name[131,135] )[135,136] ;[136,137] continue[141,149] ;[149,150] }[153,154] if[157,159] ([160,161] name[161,166] ==/!=/===/!==[167,170] num[171,172] )[172,173] {[174,175] const[179,184] name[185,189] =[190,191] string[192,197|193,196]="two" ;[197,198] name[202,205] .[205,206] name[206,210] ([210,211] name[211,215] )[215,216] ;[216,217] continue[221,229] ;[229,230] }[233,234] name[237,240] .[240,241] name[241,245] ([245,246] string[246,253|247,252]="other" )[253,254] ;[254,255] }[257,258] return[260,266] name[267,270] .[270,271] name[271,275] ([275,276] string[276,279|277,278]="," )[279,280] ;[280,281] }[282,283] name[284,291] .[291,292] name[292,295] ([295,296] name[296,303] ([303,304] [[304,305] num[305,306] ,[306,307] num[308,309] ,[309,310] num[311,312] ,[312,313] num[314,315] ][315,316] )[316,317] )[317,318] ;[318,319] name[321,326] :[326,327] for[328,331] ([332,333] const[333,338] name[339,344] name[345,347] [[348,349] num[349,350] ,[350,351] num[352,353] ][353,354] )[354,355] {[356,357] for[359,362] ([363,364] const[364,369] name[370,376] name[377,379] [[380,381] num[381,382] ,[382,383] num[384,385] ,[385,386] num[387,388] ][388,389] )[389,390] {[391,392] if[395,397] ([398,399] name[399,404] ==/!=/===/!==[405,408] name[409,415] )[415,416] {[417,418] name[422,429] .[429,430] name[430,433] ([433,434] string[434,441|435,440]="outer" ,[441,442] name[443,448] ,[448,449] name[450,456] )[456,457] ;[457,458] continue[462,470] name[471,476] ;[476,477] }[480,481] if[484,486] ([487,488] name[488,494] ==/!=/===/!==[495,498] num[499,500] )[500,501] {[502,503] name[507,514] .[514,515] name[515,518] ([518,519] string[519,526|520,525]="inner" ,[526,527] name[528,533] ,[533,534] name[535,541] )[541,542] ;[542,543] continue[547,555] ;[555,556] }[559,560] name[563,570] .[570,571] name[571,574] ([574,575] string[575,581|576,580]="tail" ,[581,582] name[583,588] ,[588,589] name[590,596] )[596,597] ;[597,598] }[600,601] }[602,603] end=604
```

## parses: tree

```
Program[0,604] sourceType="module"
  body[0]: FunctionDeclaration[0,283]
    id: Identifier[9,16] name="actions"
    params: Identifier[17,23] name="values"
    body: BlockStatement[25,283]
      body[0]: VariableDeclaration[28,43] kind="const"
        declarations: VariableDeclarator[34,42]
          id: Identifier[34,37] name="out"
          init: ArrayExpression[40,42]
      body[1]: ForOfStatement[45,258]
        left: VariableDeclaration[50,61] kind="const"
          declarations: VariableDeclarator[56,61]
            id: Identifier[56,61] name="value"
        right: Identifier[65,71] name="values"
        body: BlockStatement[73,258]
          body[0]: IfStatement[77,154]
            test: BinaryExpression[81,92] operator="==="
              left: Identifier[81,86] name="value"
              right: Literal[91,92] value=1 raw="1"
            consequent: BlockStatement[94,154]
              body[0]: VariableDeclaration[99,118] kind="const"
                declarations: VariableDeclarator[105,117]
                  id: Identifier[105,109] name="mark"
                  init: Literal[112,117] value="one" raw="\"one\""
              body[1]: ExpressionStatement[122,137]
                expression: CallExpression[122,136]
                  callee: MemberExpression[122,130]
                    object: Identifier[122,125] name="out"
                    property: Identifier[126,130] name="push"
                  arguments: Identifier[131,135] name="mark"
              body[2]: ContinueStatement[141,150]
          body[1]: IfStatement[157,234]
            test: BinaryExpression[161,172] operator="==="
              left: Identifier[161,166] name="value"
              right: Literal[171,172] value=2 raw="2"
            consequent: BlockStatement[174,234]
              body[0]: VariableDeclaration[179,198] kind="const"
                declarations: VariableDeclarator[185,197]
                  id: Identifier[185,189] name="mark"
                  init: Literal[192,197] value="two" raw="\"two\""
              body[1]: ExpressionStatement[202,217]
                expression: CallExpression[202,216]
                  callee: MemberExpression[202,210]
                    object: Identifier[202,205] name="out"
                    property: Identifier[206,210] name="push"
                  arguments: Identifier[211,215] name="mark"
              body[2]: ContinueStatement[221,230]
          body[2]: ExpressionStatement[237,255]
            expression: CallExpression[237,254]
              callee: MemberExpression[237,245]
                object: Identifier[237,240] name="out"
                property: Identifier[241,245] name="push"
              arguments: Literal[246,253] value="other" raw="\"other\""
      body[2]: ReturnStatement[260,281]
        argument: CallExpression[267,280]
          callee: MemberExpression[267,275]
            object: Identifier[267,270] name="out"
            property: Identifier[271,275] name="join"
          arguments: Literal[276,279] value="," raw="\",\""
  body[1]: ExpressionStatement[284,319]
    expression: CallExpression[284,318]
      callee: MemberExpression[284,295]
        object: Identifier[284,291] name="console"
        property: Identifier[292,295] name="log"
      arguments: CallExpression[296,317]
        callee: Identifier[296,303] name="actions"
        arguments: ArrayExpression[304,316]
          elements[0]: Literal[305,306] value=1 raw="1"
          elements[1]: Literal[308,309] value=2 raw="2"
          elements[2]: Literal[311,312] value=3 raw="3"
          elements[3]: Literal[314,315] value=1 raw="1"
  body[2]: LabeledStatement[321,603]
    label: Identifier[321,326] name="outer"
    body: ForOfStatement[328,603]
      left: VariableDeclaration[333,344] kind="const"
        declarations: VariableDeclarator[339,344]
          id: Identifier[339,344] name="first"
      right: ArrayExpression[348,354]
        elements[0]: Literal[349,350] value=1 raw="1"
        elements[1]: Literal[352,353] value=2 raw="2"
      body: BlockStatement[356,603]
        body: ForOfStatement[359,601]
          left: VariableDeclaration[364,376] kind="const"
            declarations: VariableDeclarator[370,376]
              id: Identifier[370,376] name="second"
          right: ArrayExpression[380,389]
            elements[0]: Literal[381,382] value=1 raw="1"
            elements[1]: Literal[384,385] value=2 raw="2"
            elements[2]: Literal[387,388] value=3 raw="3"
          body: BlockStatement[391,601]
            body[0]: IfStatement[395,481]
              test: BinaryExpression[399,415] operator="==="
                left: Identifier[399,404] name="first"
                right: Identifier[409,415] name="second"
              consequent: BlockStatement[417,481]
                body[0]: ExpressionStatement[422,458]
                  expression: CallExpression[422,457]
                    callee: MemberExpression[422,433]
                      object: Identifier[422,429] name="console"
                      property: Identifier[430,433] name="log"
                    arguments[0]: Literal[434,441] value="outer" raw="\"outer\""
                    arguments[1]: Identifier[443,448] name="first"
                    arguments[2]: Identifier[450,456] name="second"
                body[1]: ContinueStatement[462,477]
                  label: Identifier[471,476] name="outer"
            body[1]: IfStatement[484,560]
              test: BinaryExpression[488,500] operator="==="
                left: Identifier[488,494] name="second"
                right: Literal[499,500] value=1 raw="1"
              consequent: BlockStatement[502,560]
                body[0]: ExpressionStatement[507,543]
                  expression: CallExpression[507,542]
                    callee: MemberExpression[507,518]
                      object: Identifier[507,514] name="console"
                      property: Identifier[515,518] name="log"
                    arguments[0]: Literal[519,526] value="inner" raw="\"inner\""
                    arguments[1]: Identifier[528,533] name="first"
                    arguments[2]: Identifier[535,541] name="second"
                body[1]: ContinueStatement[547,556]
            body[2]: ExpressionStatement[563,598]
              expression: CallExpression[563,597]
                callee: MemberExpression[563,574]
                  object: Identifier[563,570] name="console"
                  property: Identifier[571,574] name="log"
                arguments[0]: Literal[575,581] value="tail" raw="\"tail\""
                arguments[1]: Identifier[583,588] name="first"
                arguments[2]: Identifier[590,596] name="second"
```

## prints {"mode":"beautify"}: code

```
function actions(values) {
  const out = [];
  for (const value of values) {
    if (value === 1) {
      const mark = "one";
      out.push(mark);
      continue;
    }
    if (value === 2) {
      const mark = "two";
      out.push(mark);
      continue;
    }
    out.push("other");
  }
  return out.join(",");
}
console.log(actions([1, 2, 3, 1]));

outer: for (const first of [1, 2]) {
  for (const second of [1, 2, 3]) {
    if (first === second) {
      console.log("outer", first, second);
      continue outer;
    }
    if (second === 1) {
      console.log("inner", first, second);
      continue;
    }
    console.log("tail", first, second);
  }
}
```

## prints {"mode":"minify"}: code

```
function actions(values){const out=[];for(const value of values){if(value===1){const mark="one";out.push(mark);continue}if(value===2){const mark="two";out.push(mark);continue}out.push("other")}return out.join(",")}console.log(actions([1,2,3,1]));outer:for(const first of[1,2]){for(const second of[1,2,3]){if(first===second){console.log("outer",first,second);continue outer}if(second===1){console.log("inner",first,second);continue}console.log("tail",first,second)}}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function actions(values){let out=[];for(let value of values)value===1?out.push("one"):value===2?out.push("two"):out.push("other");return out.join(",")}console.log(actions([1,2,3,1]));outer:for(let first of[1,2])for(let second of[1,2,3]){if(first===second){console.log("outer",first,second);continue outer}second===1?console.log("inner",first,second):console.log("tail",first,second)}
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function actions(o){let n=[];for(let t of o)t===1?n.push("one"):t===2?n.push("two"):n.push("other");return n.join(",")}console.log(actions([1,2,3,1]));o:for(let o of[1,2])for(let n of[1,2,3]){if(o===n){console.log("outer",o,n);continue o}n===1?console.log("inner",o,n):console.log("tail",o,n)}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(function(values){let out=[];for(let value of values)value===1?out.push("one"):value===2?out.push("two"):out.push("other");return out.join(",")}([1,2,3,1]));outer:for(let first of[1,2])for(let second of[1,2,3]){if(first===second){console.log("outer",first,second);continue outer}second===1?console.log("inner",first,second):console.log("tail",first,second)}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
console.log(function(o){let n=[];for(let t of o)t===1?n.push("one"):t===2?n.push("two"):n.push("other");return n.join(",")}([1,2,3,1]));o:for(let o of[1,2])for(let n of[1,2,3]){if(o===n){console.log("outer",o,n);continue o}n===1?console.log("inner",o,n):console.log("tail",o,n)}
```

## prints {"mode":"copy"}: code

```
function actions(values) {
	const out = [];
	for (const value of values) {
		if (value === 1) {
			const mark = "one";
			out.push(mark);
			continue;
		}
		if (value === 2) {
			const mark = "two";
			out.push(mark);
			continue;
		}
		out.push("other");
	}
	return out.join(",");
}
console.log(actions([1, 2, 3, 1]));

outer: for (const first of [1, 2]) {
	for (const second of [1, 2, 3]) {
		if (first === second) {
			console.log("outer", first, second);
			continue outer;
		}
		if (second === 1) {
			console.log("inner", first, second);
			continue;
		}
		console.log("tail", first, second);
	}
}

```
