## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,20] ,[20,21] name[22,29] ,[29,30] name[31,37] )[37,38] {[39,40] if[42,44] ([45,46] name[46,51] )[51,52] name[53,60] .[60,61] name[61,64] ([64,65] string[65,72|66,71]="first" )[72,73] ;[73,74] else[76,80] if[81,83] ([84,85] !/~[85,86] name[86,93] &&[94,96] name[97,103] .[103,104] name[104,109] ==/!=/===/!==[110,113] false[114,119] )[119,120] name[121,127] .[127,128] name[128,133] =[134,135] true[136,140] ;[140,141] }[142,143] const[144,149] name[150,156] =[157,158] {[159,160] name[162,165] name[166,171] ([171,172] )[172,173] {[174,175] name[176,183] .[183,184] name[184,187] ([187,188] string[188,193|189,192]="get" )[193,194] ;[194,195] return[196,202] this[203,207] .[207,208] name[208,215] ;[215,216] }[217,218] ,[218,219] name[221,224] name[225,230] ([230,231] name[231,236] )[236,237] {[238,239] name[240,247] .[247,248] name[248,251] ([251,252] string[252,257|253,256]="set" ,[257,258] name[259,264] )[264,265] ;[265,266] }[267,268] }[269,270] ;[270,271] for[272,275] ([276,277] const[277,282] name[283,288] name[289,291] [[292,293] true[293,297] ,[297,298] false[299,304] ][304,305] )[305,306] {[307,308] for[310,313] ([314,315] const[315,320] name[321,328] name[329,331] [[332,333] true[333,337] ,[337,338] false[339,344] ][344,345] )[345,346] {[347,348] for[351,354] ([355,356] const[356,361] name[362,369] name[370,372] [[373,374] true[374,378] ,[378,379] false[380,385] ][385,386] )[386,387] {[388,389] name[393,399] .[399,400] name[400,407] =[408,409] name[410,417] ;[417,418] name[422,427] ([427,428] name[428,433] ,[433,434] name[435,442] ,[442,443] name[444,450] )[450,451] ;[451,452] }[455,456] }[458,459] }[460,461] end=462
```

## parses: tree

```
Program[0,462] sourceType="module"
  body[0]: FunctionDeclaration[0,143]
    id: Identifier[9,14] name="visit"
    params[0]: Identifier[15,20] name="first"
    params[1]: Identifier[22,29] name="blocked"
    params[2]: Identifier[31,37] name="object"
    body: BlockStatement[39,143]
      body: IfStatement[42,141]
        test: Identifier[46,51] name="first"
        consequent: ExpressionStatement[53,74]
          expression: CallExpression[53,73]
            callee: MemberExpression[53,64]
              object: Identifier[53,60] name="console"
              property: Identifier[61,64] name="log"
            arguments: Literal[65,72] value="first" raw="\"first\""
        alternate: IfStatement[81,141]
          test: LogicalExpression[85,119] operator="&&"
            left: UnaryExpression[85,93] prefix operator="!"
              argument: Identifier[86,93] name="blocked"
            right: BinaryExpression[97,119] operator="!=="
              left: MemberExpression[97,109]
                object: Identifier[97,103] name="object"
                property: Identifier[104,109] name="value"
              right: Literal[114,119] value=false raw="false"
          consequent: ExpressionStatement[121,141]
            expression: AssignmentExpression[121,140] operator="="
              left: MemberExpression[121,133]
                object: Identifier[121,127] name="object"
                property: Identifier[128,133] name="value"
              right: Literal[136,140] value=true raw="true"
  body[1]: VariableDeclaration[144,271] kind="const"
    declarations: VariableDeclarator[150,270]
      id: Identifier[150,156] name="object"
      init: ObjectExpression[159,270]
        properties[0]: Property[162,218] kind="get"
          key: Identifier[166,171] name="value"
          value: FunctionExpression[171,218]
            body: BlockStatement[174,218]
              body[0]: ExpressionStatement[176,195]
                expression: CallExpression[176,194]
                  callee: MemberExpression[176,187]
                    object: Identifier[176,183] name="console"
                    property: Identifier[184,187] name="log"
                  arguments: Literal[188,193] value="get" raw="\"get\""
              body[1]: ReturnStatement[196,216]
                argument: MemberExpression[203,215]
                  object: ThisExpression[203,207]
                  property: Identifier[208,215] name="enabled"
        properties[1]: Property[221,268] kind="set"
          key: Identifier[225,230] name="value"
          value: FunctionExpression[230,268]
            params: Identifier[231,236] name="value"
            body: BlockStatement[238,268]
              body: ExpressionStatement[240,266]
                expression: CallExpression[240,265]
                  callee: MemberExpression[240,251]
                    object: Identifier[240,247] name="console"
                    property: Identifier[248,251] name="log"
                  arguments[0]: Literal[252,257] value="set" raw="\"set\""
                  arguments[1]: Identifier[259,264] name="value"
  body[2]: ForOfStatement[272,461]
    left: VariableDeclaration[277,288] kind="const"
      declarations: VariableDeclarator[283,288]
        id: Identifier[283,288] name="first"
    right: ArrayExpression[292,305]
      elements[0]: Literal[293,297] value=true raw="true"
      elements[1]: Literal[299,304] value=false raw="false"
    body: BlockStatement[307,461]
      body: ForOfStatement[310,459]
        left: VariableDeclaration[315,328] kind="const"
          declarations: VariableDeclarator[321,328]
            id: Identifier[321,328] name="blocked"
        right: ArrayExpression[332,345]
          elements[0]: Literal[333,337] value=true raw="true"
          elements[1]: Literal[339,344] value=false raw="false"
        body: BlockStatement[347,459]
          body: ForOfStatement[351,456]
            left: VariableDeclaration[356,369] kind="const"
              declarations: VariableDeclarator[362,369]
                id: Identifier[362,369] name="enabled"
            right: ArrayExpression[373,386]
              elements[0]: Literal[374,378] value=true raw="true"
              elements[1]: Literal[380,385] value=false raw="false"
            body: BlockStatement[388,456]
              body[0]: ExpressionStatement[393,418]
                expression: AssignmentExpression[393,417] operator="="
                  left: MemberExpression[393,407]
                    object: Identifier[393,399] name="object"
                    property: Identifier[400,407] name="enabled"
                  right: Identifier[410,417] name="enabled"
              body[1]: ExpressionStatement[422,452]
                expression: CallExpression[422,451]
                  callee: Identifier[422,427] name="visit"
                  arguments[0]: Identifier[428,433] name="first"
                  arguments[1]: Identifier[435,442] name="blocked"
                  arguments[2]: Identifier[444,450] name="object"
```

## prints {"mode":"beautify"}: code

```
function visit(first, blocked, object) {
  if (first) console.log("first"); else if (
    !blocked && object.value !== false
  ) object.value = true;
}
const object =
  {
    get value() {
      console.log("get");
      return this.enabled;
    },
    set value(value) {
      console.log("set", value);
    }
  };
for (const first of [true, false]) {
  for (const blocked of [true, false]) {
    for (const enabled of [true, false]) {
      object.enabled = enabled;
      visit(first, blocked, object);
    }
  }
}
```

## prints {"mode":"minify"}: code

```
function visit(first,blocked,object){if(first)console.log("first");else if(!blocked&&object.value!==false)object.value=true}const object={get value(){console.log("get");return this.enabled},set value(value){console.log("set",value)}};for(const first of[true,false]){for(const blocked of[true,false]){for(const enabled of[true,false]){object.enabled=enabled;visit(first,blocked,object)}}}
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false}: code

```
function visit(first,blocked,object){first?console.log("first"):blocked||object.value===!1||(object.value=!0)}const object={get value(){return console.log("get"),this.enabled},set value(value){console.log("set",value)}};for(let first of[!0,!1])for(let blocked of[!0,!1])for(let enabled of[!0,!1])object.enabled=enabled,visit(first,blocked,object);
```

## prints {"mode":"copy"}: code

```
function visit(first, blocked, object) {
	if (first) console.log("first");
	else if (!blocked && object.value !== false) object.value = true;
}
const object = {
	get value() { console.log("get"); return this.enabled; },
	set value(value) { console.log("set", value); }
};
for (const first of [true, false]) {
	for (const blocked of [true, false]) {
		for (const enabled of [true, false]) {
			object.enabled = enabled;
			visit(first, blocked, object);
		}
	}
}

```
