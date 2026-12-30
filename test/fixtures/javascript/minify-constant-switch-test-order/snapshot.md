## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] const[19,24] name[25,28] =[29,30] string[31,34|32,33]="a" ;[34,35] name[37,40] name[41,46] =[47,48] string[49,51|50,50]="" ;[51,52] switch[54,60] ([61,62] name[62,65] )[65,66] {[67,68] case[71,75] name[76,81] =[82,83] string[84,87|85,86]="b" :[87,88] default[91,98] :[98,99] case[102,106] ([107,108] name[108,113] _=[114,116] string[117,120|118,119]="c" ,[120,121] name[122,125] )[125,126] :[126,127] case[130,134] name[135,140] =[141,142] string[143,150|144,149]="never" :[150,151] }[153,154] name[156,163] .[163,164] name[164,167] ([167,168] name[168,173] )[173,174] ;[174,175] }[176,177] function[178,186] name[187,193] ([193,194] )[194,195] {[196,197] const[199,204] name[205,208] =[209,210] true[211,215] ;[215,216] try[218,221] {[222,223] switch[226,232] ([233,234] name[234,237] )[237,238] {[239,240] case[244,248] name[249,252] :[252,253] name[258,261] name[262,265] ;[265,266] }[269,270] }[272,273] catch[274,279] ([280,281] name[281,286] )[286,287] {[288,289] name[292,299] .[299,300] name[300,303] ([303,304] name[304,309] .[309,310] name[310,314] )[314,315] ;[315,316] }[318,319] }[320,321] name[322,326] ([326,327] )[327,328] ;[328,329] name[330,336] ([336,337] )[337,338] ;[338,339] end=340
```

## parses: tree

```
Program[0,340] sourceType="module"
  body[0]: FunctionDeclaration[0,177]
    id: Identifier[9,13] name="test"
    body: BlockStatement[16,177]
      body[0]: VariableDeclaration[19,35] kind="const"
        declarations: VariableDeclarator[25,34]
          id: Identifier[25,28] name="key"
          init: Literal[31,34] value="a" raw="\"a\""
      body[1]: VariableDeclaration[37,52] kind="let"
        declarations: VariableDeclarator[41,51]
          id: Identifier[41,46] name="order"
          init: Literal[49,51] raw="\"\""
      body[2]: SwitchStatement[54,154]
        discriminant: Identifier[62,65] name="key"
        cases[0]: SwitchCase[71,88]
          test: AssignmentExpression[76,87] operator="="
            left: Identifier[76,81] name="order"
            right: Literal[84,87] value="b" raw="\"b\""
        cases[1]: SwitchCase[91,99]
        cases[2]: SwitchCase[102,127]
          test: SequenceExpression[108,125]
            expressions[0]: AssignmentExpression[108,120] operator="+="
              left: Identifier[108,113] name="order"
              right: Literal[117,120] value="c" raw="\"c\""
            expressions[1]: Identifier[122,125] name="key"
        cases[3]: SwitchCase[130,151]
          test: AssignmentExpression[135,150] operator="="
            left: Identifier[135,140] name="order"
            right: Literal[143,150] value="never" raw="\"never\""
      body[3]: ExpressionStatement[156,175]
        expression: CallExpression[156,174]
          callee: MemberExpression[156,167]
            object: Identifier[156,163] name="console"
            property: Identifier[164,167] name="log"
          arguments: Identifier[168,173] name="order"
  body[1]: FunctionDeclaration[178,321]
    id: Identifier[187,193] name="shadow"
    body: BlockStatement[196,321]
      body[0]: VariableDeclaration[199,216] kind="const"
        declarations: VariableDeclarator[205,215]
          id: Identifier[205,208] name="key"
          init: Literal[211,215] value=true raw="true"
      body[1]: TryStatement[218,319]
        block: BlockStatement[222,273]
          body: SwitchStatement[226,270]
            discriminant: Identifier[234,237] name="key"
            cases: SwitchCase[244,266]
              test: Identifier[249,252] name="key"
              consequent: VariableDeclaration[258,266] kind="let"
                declarations: VariableDeclarator[262,265]
                  id: Identifier[262,265] name="key"
        handler: CatchClause[274,319]
          param: Identifier[281,286] name="error"
          body: BlockStatement[288,319]
            body: ExpressionStatement[292,316]
              expression: CallExpression[292,315]
                callee: MemberExpression[292,303]
                  object: Identifier[292,299] name="console"
                  property: Identifier[300,303] name="log"
                arguments: MemberExpression[304,314]
                  object: Identifier[304,309] name="error"
                  property: Identifier[310,314] name="name"
  body[2]: ExpressionStatement[322,329]
    expression: CallExpression[322,328]
      callee: Identifier[322,326] name="test"
  body[3]: ExpressionStatement[330,339]
    expression: CallExpression[330,338]
      callee: Identifier[330,336] name="shadow"
```

## prints {"mode":"beautify"}: code

```
function test() {
  const key = "a";
  let order = "";
  switch (key) {
    case order = "b":
    default:
    case order += "c", key:
    case order = "never":
  }
  console.log(order);
}
function shadow() {
  const key = true;
  try {
    switch (key) {
      case key:
        let key;
    }
  } catch (error) {
    console.log(error.name);
  }
}
test();
shadow();
```

## prints {"mode":"minify"}: code

```
function test(){const key="a";let order="";switch(key){case order="b":default:case order+="c",key:case order="never":}console.log(order)}function shadow(){const key=true;try{switch(key){case key:let key}}catch(error){console.log(error.name)}}test();shadow();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log("bc");try{switch(!0){case key:let key}}catch(error){console.log(error.name)}
```

## prints {"mode":"copy"}: code

```
function test() {
	const key = "a";
	let order = "";
	switch (key) {
		case order = "b":
		default:
		case (order += "c", key):
		case order = "never":
	}
	console.log(order);
}
function shadow() {
	const key = true;
	try {
		switch (key) {
			case key:
				let key;
		}
	} catch (error) {
		console.log(error.name);
	}
}
test();
shadow();

```
