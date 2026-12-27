## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] if[19,21] ([22,23] name[23,24] .[24,25] name[25,31] )[31,32] {[33,34] name[37,38] .[38,39] name[39,43] ([43,44] )[44,45] ;[45,46] return[49,55] ;[55,56] }[58,59] var[61,64] name[65,68] ;[68,69] if[71,73] ([74,75] name[75,76] .[76,77] name[77,85] ==/!=/===/!==[86,89] void[90,94] num[95,96] )[96,97] for[100,103] ([104,105] var[105,108] name[109,110] =[111,112] num[113,114] ;[114,115] name[116,117] </>/<=/>=[118,119] name[120,121] .[121,122] name[122,129] .[129,130] name[130,136] ;[136,137] name[138,139] ++/--[139,141] )[141,142] {[143,144] if[148,150] ([151,152] name[152,153] .[153,154] name[154,161] [[161,162] name[162,163] ][163,164] ==/!=/===/!==[165,168] name[169,170] .[170,171] name[171,179] )[179,180] name[181,184] =[185,186] name[187,188] ;[188,189] }[192,193] name[195,202] .[202,203] name[203,206] ([206,207] name[207,210] )[210,211] ;[211,212] }[213,214] var[215,218] name[219,220] =[221,222] {[223,224] name[225,231] :[231,232] true[233,237] ,[237,238] name[239,243] ([243,244] )[244,245] {[246,247] name[248,255] .[255,256] name[256,259] ([259,260] string[260,266|261,265]="wait" )[266,267] ;[267,268] }[269,270] ,[270,271] name[272,279] :[279,280] [[281,282] num[282,283] ,[283,284] num[285,286] ][286,287] }[288,289] ;[289,290] name[291,295] ([295,296] )[296,297] ;[297,298] name[299,300] .[300,301] name[301,307] =[308,309] false[310,315] ;[315,316] name[317,321] ([321,322] )[322,323] ;[323,324] name[325,326] .[326,327] name[327,335] =[336,337] num[338,339] ;[339,340] name[341,345] ([345,346] )[346,347] ;[347,348] end=349
```

## parses: tree

```
Program[0,349] sourceType="module"
  body[0]: FunctionDeclaration[0,214]
    id: Identifier[9,13] name="find"
    body: BlockStatement[16,214]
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
      body[1]: VariableDeclaration[61,69] kind="var"
        declarations: VariableDeclarator[65,68]
          id: Identifier[65,68] name="pos"
      body[2]: IfStatement[71,193]
        test: BinaryExpression[75,96] operator="!=="
          left: MemberExpression[75,85]
            object: Identifier[75,76] name="q"
            property: Identifier[77,85] name="selected"
          right: UnaryExpression[90,96] prefix operator="void"
            argument: Literal[95,96] value=0 raw="0"
        consequent: ForStatement[100,193]
          init: VariableDeclaration[105,114] kind="var"
            declarations: VariableDeclarator[109,114]
              id: Identifier[109,110] name="i"
              init: Literal[113,114] value=0 raw="0"
          test: BinaryExpression[116,136] operator="<"
            left: Identifier[116,117] name="i"
            right: MemberExpression[120,136]
              object: MemberExpression[120,129]
                object: Identifier[120,121] name="q"
                property: Identifier[122,129] name="entries"
              property: Identifier[130,136] name="length"
          update: UpdateExpression[138,141] operator="++"
            argument: Identifier[138,139] name="i"
          body: BlockStatement[143,193]
            body: IfStatement[148,189]
              test: BinaryExpression[152,179] operator="==="
                left: MemberExpression[152,164] computed
                  object: MemberExpression[152,161]
                    object: Identifier[152,153] name="q"
                    property: Identifier[154,161] name="entries"
                  property: Identifier[162,163] name="i"
                right: MemberExpression[169,179]
                  object: Identifier[169,170] name="q"
                  property: Identifier[171,179] name="selected"
              consequent: ExpressionStatement[181,189]
                expression: AssignmentExpression[181,188] operator="="
                  left: Identifier[181,184] name="pos"
                  right: Identifier[187,188] name="i"
      body[3]: ExpressionStatement[195,212]
        expression: CallExpression[195,211]
          callee: MemberExpression[195,206]
            object: Identifier[195,202] name="console"
            property: Identifier[203,206] name="log"
          arguments: Identifier[207,210] name="pos"
  body[1]: VariableDeclaration[215,290] kind="var"
    declarations: VariableDeclarator[219,289]
      id: Identifier[219,220] name="q"
      init: ObjectExpression[223,289]
        properties[0]: Property[225,237] kind="init"
          key: Identifier[225,231] name="active"
          value: Literal[233,237] value=true raw="true"
        properties[1]: Property[239,270] method kind="init"
          key: Identifier[239,243] name="wait"
          value: FunctionExpression[243,270]
            body: BlockStatement[246,270]
              body: ExpressionStatement[248,268]
                expression: CallExpression[248,267]
                  callee: MemberExpression[248,259]
                    object: Identifier[248,255] name="console"
                    property: Identifier[256,259] name="log"
                  arguments: Literal[260,266] value="wait" raw="\"wait\""
        properties[2]: Property[272,287] kind="init"
          key: Identifier[272,279] name="entries"
          value: ArrayExpression[281,287]
            elements[0]: Literal[282,283] value=3 raw="3"
            elements[1]: Literal[285,286] value=4 raw="4"
  body[2]: ExpressionStatement[291,298]
    expression: CallExpression[291,297]
      callee: Identifier[291,295] name="find"
  body[3]: ExpressionStatement[299,316]
    expression: AssignmentExpression[299,315] operator="="
      left: MemberExpression[299,307]
        object: Identifier[299,300] name="q"
        property: Identifier[301,307] name="active"
      right: Literal[310,315] value=false raw="false"
  body[4]: ExpressionStatement[317,324]
    expression: CallExpression[317,323]
      callee: Identifier[317,321] name="find"
  body[5]: ExpressionStatement[325,340]
    expression: AssignmentExpression[325,339] operator="="
      left: MemberExpression[325,335]
        object: Identifier[325,326] name="q"
        property: Identifier[327,335] name="selected"
      right: Literal[338,339] value=4 raw="4"
  body[6]: ExpressionStatement[341,348]
    expression: CallExpression[341,347]
      callee: Identifier[341,345] name="find"
```

## prints {"mode":"beautify"}: code

```
function find() {
  if (q.active) {
    q.wait();
    return;
  }
  var pos;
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
function find(){if(q.active){q.wait();return}var pos;if(q.selected!==void 0)for(var i=0;i<q.entries.length;i++){if(q.entries[i]===q.selected)pos=i}console.log(pos)}var q={active:true,wait(){console.log("wait")},entries:[3,4]};find();q.active=false;find();q.selected=4;find();
```

## prints {"mode":"minify","compress":true,"mangle":false,"module":false}: code

```
function find(){if(q.active)q.wait();else{if(void 0!==q.selected)for(var pos,i=0;i<q.entries.length;i++)if(q.entries[i]===q.selected)pos=i;console.log(pos)}}var q={active:!0,wait(){console.log("wait")},entries:[3,4]};find(),q.active=!1,find(),q.selected=4,find();
```

## prints {"mode":"copy"}: code

```
function find() {
	if (q.active) {
		q.wait();
		return;
	}
	var pos;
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
