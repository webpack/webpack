## tokenizes: tokens

```
const[0,5] name[6,11] =[12,13] {[14,15] name[17,23] ([23,24] )[24,25] {[26,27] name[30,37] .[37,38] name[38,41] ([41,42] this[42,46] ==/!=/===/!==[47,50] name[51,56] )[56,57] ;[57,58] }[60,61] }[62,63] ;[63,64] function[65,73] name[74,78] ([78,79] )[79,80] {[81,82] var[84,87] name[88,93] =[94,95] name[96,101] .[101,102] name[102,108] ;[108,109] return[111,117] ([118,119] name[119,124] ||[125,127] name[128,133] )[133,134] ([134,135] )[135,136] ;[136,137] }[138,139] function[140,148] name[149,152] ([152,153] )[153,154] {[155,156] var[158,161] name[162,167] =[168,169] name[170,175] .[175,176] name[176,182] ;[182,183] return[185,191] ([192,193] name[193,198] &&[199,201] name[202,207] )[207,208] `[208,209] template[209,213] `[213,214] ;[214,215] }[216,217] function[218,226] name[227,231] ([231,232] )[232,233] {[234,235] var[237,240] name[241,246] =[247,248] name[249,256] ;[256,257] return[259,265] typeof[266,272] ([273,274] name[274,279] ||[280,282] name[283,288] )[288,289] ;[289,290] }[291,292] name[293,297] ([297,298] )[298,299] ;[299,300] name[301,304] ([304,305] )[305,306] ;[306,307] try[308,311] {[312,313] name[315,322] .[322,323] name[323,326] ([326,327] name[327,331] ([331,332] )[332,333] )[333,334] ;[334,335] }[336,337] catch[338,343] ([344,345] name[345,350] )[350,351] {[352,353] name[355,362] .[362,363] name[363,366] ([366,367] name[367,372] .[372,373] name[373,377] )[377,378] ;[378,379] }[380,381] end=382
```

## parses: tree

```
Program[0,382] sourceType="module"
  body[0]: VariableDeclaration[0,64] kind="const"
    declarations: VariableDeclarator[6,63]
      id: Identifier[6,11] name="owner"
      init: ObjectExpression[14,63]
        properties: Property[17,61] method kind="init"
          key: Identifier[17,23] name="method"
          value: FunctionExpression[23,61]
            body: BlockStatement[26,61]
              body: ExpressionStatement[30,58]
                expression: CallExpression[30,57]
                  callee: MemberExpression[30,41]
                    object: Identifier[30,37] name="console"
                    property: Identifier[38,41] name="log"
                  arguments: BinaryExpression[42,56] operator="==="
                    left: ThisExpression[42,46]
                    right: Identifier[51,56] name="owner"
  body[1]: FunctionDeclaration[65,139]
    id: Identifier[74,78] name="call"
    body: BlockStatement[81,139]
      body[0]: VariableDeclaration[84,109] kind="var"
        declarations: VariableDeclarator[88,108]
          id: Identifier[88,93] name="value"
          init: MemberExpression[96,108]
            object: Identifier[96,101] name="owner"
            property: Identifier[102,108] name="method"
      body[1]: ReturnStatement[111,137]
        argument: CallExpression[118,136]
          callee: LogicalExpression[119,133] operator="||"
            left: Identifier[119,124] name="value"
            right: Identifier[128,133] name="value"
  body[2]: FunctionDeclaration[140,217]
    id: Identifier[149,152] name="tag"
    body: BlockStatement[155,217]
      body[0]: VariableDeclaration[158,183] kind="var"
        declarations: VariableDeclarator[162,182]
          id: Identifier[162,167] name="value"
          init: MemberExpression[170,182]
            object: Identifier[170,175] name="owner"
            property: Identifier[176,182] name="method"
      body[1]: ReturnStatement[185,215]
        argument: TaggedTemplateExpression[192,214]
          tag: LogicalExpression[193,207] operator="&&"
            left: Identifier[193,198] name="value"
            right: Identifier[202,207] name="value"
          quasi: TemplateLiteral[208,214]
            quasis: TemplateElement[209,213] value={"raw":"text","cooked":"text"} tail
  body[3]: FunctionDeclaration[218,292]
    id: Identifier[227,231] name="type"
    body: BlockStatement[234,292]
      body[0]: VariableDeclaration[237,257] kind="var"
        declarations: VariableDeclarator[241,256]
          id: Identifier[241,246] name="value"
          init: Identifier[249,256] name="missing"
      body[1]: ReturnStatement[259,290]
        argument: UnaryExpression[266,289] prefix operator="typeof"
          argument: LogicalExpression[274,288] operator="||"
            left: Identifier[274,279] name="value"
            right: Identifier[283,288] name="value"
  body[4]: ExpressionStatement[293,300]
    expression: CallExpression[293,299]
      callee: Identifier[293,297] name="call"
  body[5]: ExpressionStatement[301,307]
    expression: CallExpression[301,306]
      callee: Identifier[301,304] name="tag"
  body[6]: TryStatement[308,381]
    block: BlockStatement[312,337]
      body: ExpressionStatement[315,335]
        expression: CallExpression[315,334]
          callee: MemberExpression[315,326]
            object: Identifier[315,322] name="console"
            property: Identifier[323,326] name="log"
          arguments: CallExpression[327,333]
            callee: Identifier[327,331] name="type"
    handler: CatchClause[338,381]
      param: Identifier[345,350] name="error"
      body: BlockStatement[352,381]
        body: ExpressionStatement[355,379]
          expression: CallExpression[355,378]
            callee: MemberExpression[355,366]
              object: Identifier[355,362] name="console"
              property: Identifier[363,366] name="log"
            arguments: MemberExpression[367,377]
              object: Identifier[367,372] name="error"
              property: Identifier[373,377] name="name"
```

## prints {"mode":"beautify"}: code

```
const owner = {
  method() {
    console.log(this === owner);
  },
};
function call() {
  var value = owner.method;
  return (value || value)();
}
function tag() {
  var value = owner.method;
  return (value && value)`text`;
}
function type() {
  var value = missing;
  return typeof (value || value);
}
call();
tag();
try {
  console.log(type());
} catch (error) {
  console.log(error.name);
}
```

## prints {"mode":"minify"}: code

```
const owner={method(){console.log(this===owner)}};function call(){var value=owner.method;return(value||value)()}function tag(){var value=owner.method;return(value&&value)`text`}function type(){var value=missing;return typeof(value||value)}call();tag();try{console.log(type())}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
let e={method(){console.log(this===e)}};(0,e.method)();(0,e.method)`text`;try{console.log(typeof(0,missing))}catch(e){console.log(e.name)}
```

## prints {"mode":"copy"}: code

```
const owner = {
	method() {
		console.log(this === owner);
	}
};
function call() {
	var value = owner.method;
	return (value || value)();
}
function tag() {
	var value = owner.method;
	return (value && value)`text`;
}
function type() {
	var value = missing;
	return typeof (value || value);
}
call();
tag();
try {
	console.log(type());
} catch (error) {
	console.log(error.name);
}

```
