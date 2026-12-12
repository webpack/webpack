## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] var[20,23] name[24,27] =[28,29] [[30,31] string[31,36|32,35]="foo" ][36,37] ;[37,38] var[40,43] name[44,49] =[50,51] name[52,55] [[55,56] num[56,57] ][57,58] ;[58,59] return[61,67] name[68,73] .[73,74] name[74,85] ([85,86] )[86,87] ;[87,88] }[89,90] function[91,99] name[100,106] ([106,107] )[107,108] {[109,110] var[112,115] name[116,120] =[121,122] string[123,127|124,126]="ab" ;[127,128] var[130,133] name[134,141] =[142,143] name[144,148] [[148,149] num[149,150] ][150,151] ;[151,152] return[154,160] name[161,168] .[168,169] name[169,170] ;[170,171] }[172,173] function[174,182] name[183,192] ([192,193] )[193,194] {[195,196] var[198,201] name[202,207] =[208,209] [[210,211] num[211,212] ,[212,213] ,[214,215] num[216,217] ][217,218] ;[218,219] var[221,224] name[225,229] =[230,231] name[232,237] [[237,238] num[238,239] ][239,240] ;[240,241] return[243,249] new[250,253] name[254,258] ([258,259] )[259,260] ;[260,261] }[262,263] [[264,265] name[265,270] ,[270,271] name[272,278] ,[278,279] name[280,289] ][289,290] .[290,291] name[291,298] ([298,299] function[299,307] ([308,309] name[309,311] )[311,312] {[313,314] try[316,319] {[320,321] name[324,326] ([326,327] )[327,328] ;[328,329] }[331,332] catch[333,338] ([339,340] name[340,345] )[345,346] {[347,348] name[351,358] .[358,359] name[359,362] ([362,363] name[363,368] .[368,369] name[369,373] )[373,374] ;[374,375] }[377,378] }[379,380] )[380,381] ;[381,382] end=383
```

## parses: tree

```
Program[0,383] sourceType="module"
  body[0]: FunctionDeclaration[0,90]
    id: Identifier[9,14] name="upper"
    body: BlockStatement[17,90]
      body[0]: VariableDeclaration[20,38] kind="var"
        declarations: VariableDeclarator[24,37]
          id: Identifier[24,27] name="ref"
          init: ArrayExpression[30,37]
            elements: Literal[31,36] value="foo" raw="\"foo\""
      body[1]: VariableDeclaration[40,59] kind="var"
        declarations: VariableDeclarator[44,58]
          id: Identifier[44,49] name="value"
          init: MemberExpression[52,58] computed
            object: Identifier[52,55] name="ref"
            property: Literal[56,57] value=1 raw="1"
      body[2]: ReturnStatement[61,88]
        argument: CallExpression[68,87]
          callee: MemberExpression[68,85]
            object: Identifier[68,73] name="value"
            property: Identifier[74,85] name="toUpperCase"
  body[1]: FunctionDeclaration[91,173]
    id: Identifier[100,106] name="member"
    body: BlockStatement[109,173]
      body[0]: VariableDeclaration[112,128] kind="var"
        declarations: VariableDeclarator[116,127]
          id: Identifier[116,120] name="text"
          init: Literal[123,127] value="ab" raw="\"ab\""
      body[1]: VariableDeclaration[130,152] kind="var"
        declarations: VariableDeclarator[134,151]
          id: Identifier[134,141] name="missing"
          init: MemberExpression[144,151] computed
            object: Identifier[144,148] name="text"
            property: Literal[149,150] value=5 raw="5"
      body[2]: ReturnStatement[154,171]
        argument: MemberExpression[161,170]
          object: Identifier[161,168] name="missing"
          property: Identifier[169,170] name="x"
  body[2]: FunctionDeclaration[174,263]
    id: Identifier[183,192] name="construct"
    body: BlockStatement[195,263]
      body[0]: VariableDeclaration[198,219] kind="var"
        declarations: VariableDeclarator[202,218]
          id: Identifier[202,207] name="holes"
          init: ArrayExpression[210,218]
            elements[0]: Literal[211,212] value=1 raw="1"
            elements[1]: null
            elements[2]: Literal[216,217] value=3 raw="3"
      body[1]: VariableDeclaration[221,241] kind="var"
        declarations: VariableDeclarator[225,240]
          id: Identifier[225,229] name="hole"
          init: MemberExpression[232,240] computed
            object: Identifier[232,237] name="holes"
            property: Literal[238,239] value=1 raw="1"
      body[2]: ReturnStatement[243,261]
        argument: NewExpression[250,260]
          callee: Identifier[254,258] name="hole"
  body[3]: ExpressionStatement[264,382]
    expression: CallExpression[264,381]
      callee: MemberExpression[264,298]
        object: ArrayExpression[264,290]
          elements[0]: Identifier[265,270] name="upper"
          elements[1]: Identifier[272,278] name="member"
          elements[2]: Identifier[280,289] name="construct"
        property: Identifier[291,298] name="forEach"
      arguments: FunctionExpression[299,380]
        params: Identifier[309,311] name="fn"
        body: BlockStatement[313,380]
          body: TryStatement[316,378]
            block: BlockStatement[320,332]
              body: ExpressionStatement[324,329]
                expression: CallExpression[324,328]
                  callee: Identifier[324,326] name="fn"
            handler: CatchClause[333,378]
              param: Identifier[340,345] name="error"
              body: BlockStatement[347,378]
                body: ExpressionStatement[351,375]
                  expression: CallExpression[351,374]
                    callee: MemberExpression[351,362]
                      object: Identifier[351,358] name="console"
                      property: Identifier[359,362] name="log"
                    arguments: MemberExpression[363,373]
                      object: Identifier[363,368] name="error"
                      property: Identifier[369,373] name="name"
```

## prints {"mode":"beautify"}: code

```
function upper() {
  var ref = ["foo"];
  var value = ref[1];
  return value.toUpperCase();
}
function member() {
  var text = "ab";
  var missing = text[5];
  return missing.x;
}
function construct() {
  var holes = [1, , 3];
  var hole = holes[1];
  return new hole;
}
[upper, member, construct].forEach(
  function(fn) {
    try {
      fn();
    } catch (error) {
      console.log(error.name);
    }
  }
);
```

## prints {"mode":"minify"}: code

```
function upper(){var ref=["foo"];var value=ref[1];return value.toUpperCase()}function member(){var text="ab";var missing=text[5];return missing.x}function construct(){var holes=[1,,3];var hole=holes[1];return new hole}[upper,member,construct].forEach(function(fn){try{fn()}catch(error){console.log(error.name)}});
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
[function(){return(void 0).toUpperCase()},function(){return(void 0).x},function(){return new(void 0)}].forEach(function(fn){try{fn()}catch(error){console.log(error.name)}});
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true}: code

```
[function(){return(void 0).toUpperCase()},function(){return(void 0).x},function(){return new(void 0)}].forEach(function(r){try{r()}catch(r){console.log(r.name)}});
```

## prints {"mode":"copy"}: code

```
function upper() {
	var ref = ["foo"];
	var value = ref[1];
	return value.toUpperCase();
}
function member() {
	var text = "ab";
	var missing = text[5];
	return missing.x;
}
function construct() {
	var holes = [1, , 3];
	var hole = holes[1];
	return new hole();
}
[upper, member, construct].forEach(function (fn) {
	try {
		fn();
	} catch (error) {
		console.log(error.name);
	}
});

```
