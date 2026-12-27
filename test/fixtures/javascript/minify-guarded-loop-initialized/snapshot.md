## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] if[19,21] ([22,23] name[23,24] .[24,25] name[25,31] )[31,32] {[33,34] name[37,38] .[38,39] name[39,43] ([43,44] )[44,45] ;[45,46] return[49,55] ;[55,56] }[58,59] var[61,64] name[65,68] =[69,70] +/-[71,72] num[72,73] ;[73,74] if[76,78] ([79,80] name[80,81] .[81,82] name[82,90] ==/!=/===/!==[91,94] void[95,99] num[100,101] )[101,102] for[105,108] ([109,110] var[110,113] name[114,115] =[116,117] num[118,119] ;[119,120] name[121,122] </>/<=/>=[123,124] name[125,126] .[126,127] name[127,134] .[134,135] name[135,141] ;[141,142] name[143,144] ++/--[144,146] )[146,147] {[148,149] if[153,155] ([156,157] name[157,158] .[158,159] name[159,166] [[166,167] name[167,168] ][168,169] ==/!=/===/!==[170,173] name[174,175] .[175,176] name[176,184] )[184,185] name[186,189] =[190,191] name[192,193] ;[193,194] }[197,198] name[200,207] .[207,208] name[208,211] ([211,212] name[212,215] )[215,216] ;[216,217] }[218,219] var[220,223] name[224,225] =[226,227] {[228,229] name[230,236] :[236,237] true[238,242] ,[242,243] name[244,248] ([248,249] )[249,250] {[251,252] name[253,260] .[260,261] name[261,264] ([264,265] string[265,271|266,270]="wait" )[271,272] ;[272,273] }[274,275] ,[275,276] name[277,284] :[284,285] [[286,287] num[287,288] ,[288,289] num[290,291] ][291,292] }[293,294] ;[294,295] name[296,300] ([300,301] )[301,302] ;[302,303] name[304,305] .[305,306] name[306,312] =[313,314] false[315,320] ;[320,321] name[322,326] ([326,327] )[327,328] ;[328,329] name[330,331] .[331,332] name[332,340] =[341,342] num[343,344] ;[344,345] name[346,350] ([350,351] )[351,352] ;[352,353] end=354
```

## parses: tree

```
Program[0,354] sourceType="module"
  body[0]: FunctionDeclaration[0,219]
    id: Identifier[9,13] name="find"
    body: BlockStatement[16,219]
      body[0]: IfStatement[19,59]
        test: MemberExpression[23,31]
          object: Identifier[23,24] name="q"
          property: Identifier[25,31] name="active"
        consequent: BlockStatement[33,59]
          body[0]: ExpressionStatement[37,46]
            expression: CallExpression[37,45]
              callee: MemberExpression[37,43]
                object: Identifier[37,38] name="q"
                property: Identifier[39,43] name="wait"
          body[1]: ReturnStatement[49,56]
      body[1]: VariableDeclaration[61,74] kind="var"
        declarations: VariableDeclarator[65,73]
          id: Identifier[65,68] name="pos"
          init: UnaryExpression[71,73] prefix operator="-"
            argument: Literal[72,73] value=1 raw="1"
      body[2]: IfStatement[76,198]
        test: BinaryExpression[80,101] operator="!=="
          left: MemberExpression[80,90]
            object: Identifier[80,81] name="q"
            property: Identifier[82,90] name="selected"
          right: UnaryExpression[95,101] prefix operator="void"
            argument: Literal[100,101] value=0 raw="0"
        consequent: ForStatement[105,198]
          init: VariableDeclaration[110,119] kind="var"
            declarations: VariableDeclarator[114,119]
              id: Identifier[114,115] name="i"
              init: Literal[118,119] value=0 raw="0"
          test: BinaryExpression[121,141] operator="<"
            left: Identifier[121,122] name="i"
            right: MemberExpression[125,141]
              object: MemberExpression[125,134]
                object: Identifier[125,126] name="q"
                property: Identifier[127,134] name="entries"
              property: Identifier[135,141] name="length"
          update: UpdateExpression[143,146] operator="++"
            argument: Identifier[143,144] name="i"
          body: BlockStatement[148,198]
            body: IfStatement[153,194]
              test: BinaryExpression[157,184] operator="==="
                left: MemberExpression[157,169] computed
                  object: MemberExpression[157,166]
                    object: Identifier[157,158] name="q"
                    property: Identifier[159,166] name="entries"
                  property: Identifier[167,168] name="i"
                right: MemberExpression[174,184]
                  object: Identifier[174,175] name="q"
                  property: Identifier[176,184] name="selected"
              consequent: ExpressionStatement[186,194]
                expression: AssignmentExpression[186,193] operator="="
                  left: Identifier[186,189] name="pos"
                  right: Identifier[192,193] name="i"
      body[3]: ExpressionStatement[200,217]
        expression: CallExpression[200,216]
          callee: MemberExpression[200,211]
            object: Identifier[200,207] name="console"
            property: Identifier[208,211] name="log"
          arguments: Identifier[212,215] name="pos"
  body[1]: VariableDeclaration[220,295] kind="var"
    declarations: VariableDeclarator[224,294]
      id: Identifier[224,225] name="q"
      init: ObjectExpression[228,294]
        properties[0]: Property[230,242] kind="init"
          key: Identifier[230,236] name="active"
          value: Literal[238,242] value=true raw="true"
        properties[1]: Property[244,275] method kind="init"
          key: Identifier[244,248] name="wait"
          value: FunctionExpression[248,275]
            body: BlockStatement[251,275]
              body: ExpressionStatement[253,273]
                expression: CallExpression[253,272]
                  callee: MemberExpression[253,264]
                    object: Identifier[253,260] name="console"
                    property: Identifier[261,264] name="log"
                  arguments: Literal[265,271] value="wait" raw="\"wait\""
        properties[2]: Property[277,292] kind="init"
          key: Identifier[277,284] name="entries"
          value: ArrayExpression[286,292]
            elements[0]: Literal[287,288] value=3 raw="3"
            elements[1]: Literal[290,291] value=4 raw="4"
  body[2]: ExpressionStatement[296,303]
    expression: CallExpression[296,302]
      callee: Identifier[296,300] name="find"
  body[3]: ExpressionStatement[304,321]
    expression: AssignmentExpression[304,320] operator="="
      left: MemberExpression[304,312]
        object: Identifier[304,305] name="q"
        property: Identifier[306,312] name="active"
      right: Literal[315,320] value=false raw="false"
  body[4]: ExpressionStatement[322,329]
    expression: CallExpression[322,328]
      callee: Identifier[322,326] name="find"
  body[5]: ExpressionStatement[330,345]
    expression: AssignmentExpression[330,344] operator="="
      left: MemberExpression[330,340]
        object: Identifier[330,331] name="q"
        property: Identifier[332,340] name="selected"
      right: Literal[343,344] value=4 raw="4"
  body[6]: ExpressionStatement[346,353]
    expression: CallExpression[346,352]
      callee: Identifier[346,350] name="find"
```

## prints {"mode":"beautify"}: code

```
function find() {
  if (q.active) {
    q.wait();
    return;
  }
  var pos = -1;
  if (q.selected !== void 0) for (var i = 0; i < q.entries.length; i++) {
    if (q.entries[i] === q.selected) pos = i;
  }
  console.log(pos);
}
var q = {
  active: true,
  wait() {
    console.log("wait");
  },
  entries: [3, 4],
};
find();
q.active = false;
find();
q.selected = 4;
find();
```

## prints {"mode":"minify"}: code

```
function find(){if(q.active){q.wait();return}var pos=-1;if(q.selected!==void 0)for(var i=0;i<q.entries.length;i++){if(q.entries[i]===q.selected)pos=i}console.log(pos)}var q={active:true,wait(){console.log("wait")},entries:[3,4]};find();q.active=false;find();q.selected=4;find();
```

## prints {"mode":"minify","compress":true,"mangle":false,"module":false}: code

```
function find(){if(q.active){q.wait();return}var pos=-1;if(q.selected!==void 0)for(var i=0;i<q.entries.length;i++)if(q.entries[i]===q.selected)pos=i;console.log(pos)}var q={active:!0,wait(){console.log("wait")},entries:[3,4]};find(),q.active=!1,find(),q.selected=4,find();
```

## prints {"mode":"copy"}: code

```
function find() {
	if (q.active) {
		q.wait();
		return;
	}
	var pos = -1;
	if (q.selected !== void 0)
		for (var i = 0; i < q.entries.length; i++) {
			if (q.entries[i] === q.selected) pos = i;
		}
	console.log(pos);
}
var q = { active: true, wait() { console.log("wait"); }, entries: [3, 4] };
find();
q.active = false;
find();
q.selected = 4;
find();

```
