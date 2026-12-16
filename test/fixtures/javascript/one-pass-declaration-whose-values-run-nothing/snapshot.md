## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] var[16,19] name[20,21] =[22,23] ([24,25] function[25,33] ([34,35] )[35,36] {[37,38] {[41,42] return[46,52] ;[52,53] name[57,58] ([58,59] )[59,60] ;[60,61] }[64,65] }[67,68] )[68,69] ([69,70] )[70,71] ;[71,72] var[74,77] name[78,79] ;[79,80] }[81,82] var[83,86] name[87,91] =[92,93] new[94,97] ([98,99] function[99,107] ([108,109] )[109,110] {[111,112] var[114,117] name[118,119] =[120,121] ([122,123] function[123,131] ([132,133] )[133,134] {[135,136] {[139,140] return[144,150] ;[150,151] name[155,156] ([156,157] )[157,158] ;[158,159] }[162,163] }[165,166] )[166,167] ([167,168] )[168,169] ;[169,170] var[172,175] name[176,177] ;[177,178] }[179,180] )[180,181] ([181,182] )[182,183] ;[183,184] name[185,192] .[192,193] name[193,196] ([196,197] name[197,198] ([198,199] )[199,200] ,[200,201] typeof[202,208] name[209,213] )[213,214] ;[214,215] end=216
```

## parses: tree

```
Program[0,216] sourceType="module"
  body[0]: FunctionDeclaration[0,82]
    id: Identifier[9,10] name="q"
    body: BlockStatement[13,82]
      body[0]: VariableDeclaration[16,72] kind="var"
        declarations: VariableDeclarator[20,71]
          id: Identifier[20,21] name="u"
          init: CallExpression[24,71]
            callee: FunctionExpression[25,68]
              body: BlockStatement[37,68]
                body: BlockStatement[41,65]
                  body[0]: ReturnStatement[46,53]
                  body[1]: ExpressionStatement[57,61]
                    expression: CallExpression[57,60]
                      callee: Identifier[57,58] name="g"
      body[1]: VariableDeclaration[74,80] kind="var"
        declarations: VariableDeclarator[78,79]
          id: Identifier[78,79] name="v"
  body[1]: VariableDeclaration[83,184] kind="var"
    declarations: VariableDeclarator[87,183]
      id: Identifier[87,91] name="made"
      init: NewExpression[94,183]
        callee: FunctionExpression[99,180]
          body: BlockStatement[111,180]
            body[0]: VariableDeclaration[114,170] kind="var"
              declarations: VariableDeclarator[118,169]
                id: Identifier[118,119] name="u"
                init: CallExpression[122,169]
                  callee: FunctionExpression[123,166]
                    body: BlockStatement[135,166]
                      body: BlockStatement[139,163]
                        body[0]: ReturnStatement[144,151]
                        body[1]: ExpressionStatement[155,159]
                          expression: CallExpression[155,158]
                            callee: Identifier[155,156] name="g"
            body[1]: VariableDeclaration[172,178] kind="var"
              declarations: VariableDeclarator[176,177]
                id: Identifier[176,177] name="v"
  body[2]: ExpressionStatement[185,215]
    expression: CallExpression[185,214]
      callee: MemberExpression[185,196]
        object: Identifier[185,192] name="console"
        property: Identifier[193,196] name="log"
      arguments[0]: CallExpression[197,200]
        callee: Identifier[197,198] name="q"
      arguments[1]: UnaryExpression[202,213] prefix operator="typeof"
        argument: Identifier[209,213] name="made"
```

## prints {"mode":"beautify"}: code

```
function q() {
  var u =
    function () {
      {
        return;
        g();
      }
    }();
  var v;
}
var made =
  new function () {
    var u =
      function () {
        {
          return;
          g();
        }
      }();
    var v;
  }();
console.log(q(), typeof made);
```

## prints {"mode":"minify"}: code

```
function q(){var u=function(){{return;g()}}();var v}var made=new function(){var u=function(){{return;g()}}();var v};console.log(q(),typeof made);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function q(){}var made=new function(){};console.log(q(),typeof made);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function q(){}var made=new function(){};console.log(q(),typeof made);
```

## prints {"mode":"copy"}: code

```
function q() {
	var u = (function () {
		{
			return;
			g();
		}
	})();
	var v;
}
var made = new (function () {
	var u = (function () {
		{
			return;
			g();
		}
	})();
	var v;
})();
console.log(q(), typeof made);

```
