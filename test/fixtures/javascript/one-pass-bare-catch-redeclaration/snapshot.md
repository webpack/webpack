## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] )[16,17] {[18,19] try[21,24] {[25,26] throw[29,34] num[35,36] ;[36,37] }[39,40] catch[41,46] ([47,48] name[48,53] )[53,54] {[55,56] var[59,62] name[63,68] ;[68,69] var[72,75] name[76,81] ;[81,82] }[84,85] }[86,87] function[88,96] name[97,110] ([110,111] )[111,112] {[113,114] try[116,119] {[120,121] throw[124,129] num[130,131] ;[131,132] }[134,135] catch[136,141] ([142,143] name[143,148] )[148,149] {[150,151] var[154,157] name[158,163] ;[163,164] var[167,170] name[171,176] ;[176,177] name[180,187] .[187,188] name[188,191] ([191,192] name[192,197] )[197,198] ;[198,199] }[201,202] }[203,204] function[205,213] name[214,225] ([225,226] )[226,227] {[228,229] try[231,234] {[235,236] throw[239,244] num[245,246] ;[246,247] }[249,250] catch[251,256] ([257,258] name[258,263] )[263,264] {[265,266] var[269,272] name[273,278] ;[278,279] }[281,282] name[284,291] .[291,292] name[292,295] ([295,296] typeof[296,302] name[303,308] ,[308,309] name[310,315] )[315,316] ;[316,317] }[318,319] name[320,326] ([326,327] )[327,328] ;[328,329] name[330,343] ([343,344] )[344,345] ;[345,346] name[347,358] ([358,359] )[359,360] ;[360,361] end=362
```

## parses: tree

```
Program[0,362] sourceType="module"
  body[0]: FunctionDeclaration[0,87]
    id: Identifier[9,15] name="unused"
    body: BlockStatement[18,87]
      body: TryStatement[21,85]
        block: BlockStatement[25,40]
          body: ThrowStatement[29,37]
            argument: Literal[35,36] value=1 raw="1"
        handler: CatchClause[41,85]
          param: Identifier[48,53] name="error"
          body: BlockStatement[55,85]
            body[0]: VariableDeclaration[59,69] kind="var"
              declarations: VariableDeclarator[63,68]
                id: Identifier[63,68] name="error"
            body[1]: VariableDeclaration[72,82] kind="var"
              declarations: VariableDeclarator[76,81]
                id: Identifier[76,81] name="error"
  body[1]: FunctionDeclaration[88,204]
    id: Identifier[97,110] name="readParameter"
    body: BlockStatement[113,204]
      body: TryStatement[116,202]
        block: BlockStatement[120,135]
          body: ThrowStatement[124,132]
            argument: Literal[130,131] value=2 raw="2"
        handler: CatchClause[136,202]
          param: Identifier[143,148] name="error"
          body: BlockStatement[150,202]
            body[0]: VariableDeclaration[154,164] kind="var"
              declarations: VariableDeclarator[158,163]
                id: Identifier[158,163] name="error"
            body[1]: VariableDeclaration[167,177] kind="var"
              declarations: VariableDeclarator[171,176]
                id: Identifier[171,176] name="error"
            body[2]: ExpressionStatement[180,199]
              expression: CallExpression[180,198]
                callee: MemberExpression[180,191]
                  object: Identifier[180,187] name="console"
                  property: Identifier[188,191] name="log"
                arguments: Identifier[192,197] name="error"
  body[2]: FunctionDeclaration[205,319]
    id: Identifier[214,225] name="readHoisted"
    body: BlockStatement[228,319]
      body[0]: TryStatement[231,282]
        block: BlockStatement[235,250]
          body: ThrowStatement[239,247]
            argument: Literal[245,246] value=3 raw="3"
        handler: CatchClause[251,282]
          param: Identifier[258,263] name="error"
          body: BlockStatement[265,282]
            body: VariableDeclaration[269,279] kind="var"
              declarations: VariableDeclarator[273,278]
                id: Identifier[273,278] name="error"
      body[1]: ExpressionStatement[284,317]
        expression: CallExpression[284,316]
          callee: MemberExpression[284,295]
            object: Identifier[284,291] name="console"
            property: Identifier[292,295] name="log"
          arguments[0]: UnaryExpression[296,308] prefix operator="typeof"
            argument: Identifier[303,308] name="error"
          arguments[1]: Identifier[310,315] name="error"
  body[3]: ExpressionStatement[320,329]
    expression: CallExpression[320,328]
      callee: Identifier[320,326] name="unused"
  body[4]: ExpressionStatement[330,346]
    expression: CallExpression[330,345]
      callee: Identifier[330,343] name="readParameter"
  body[5]: ExpressionStatement[347,361]
    expression: CallExpression[347,360]
      callee: Identifier[347,358] name="readHoisted"
```

## prints {"mode":"beautify"}: code

```
function unused() {
  try {
    throw 1;
  } catch (error) {
    var error;
    var error;
  }
}
function readParameter() {
  try {
    throw 2;
  } catch (error) {
    var error;
    var error;
    console.log(error);
  }
}
function readHoisted() {
  try {
    throw 3;
  } catch (error) {
    var error;
  }
  console.log(typeof error, error);
}
unused();
readParameter();
readHoisted();
```

## prints {"mode":"minify"}: code

```
function unused(){try{throw 1}catch(error){var error;var error}}function readParameter(){try{throw 2}catch(error){var error;var error;console.log(error)}}function readHoisted(){try{throw 3}catch(error){var error}console.log(typeof error,error)}unused();readParameter();readHoisted();
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function unused(){try{throw 1}catch{}}function readParameter(){try{throw 2}catch(error){console.log(error)}}function readHoisted(){try{throw 3}catch(error){var error}console.log(typeof error,error)}unused(),readParameter(),readHoisted();
```

## prints {"mode":"copy"}: code

```
function unused() {
	try {
		throw 1;
	} catch (error) {
		var error;
		var error;
	}
}
function readParameter() {
	try {
		throw 2;
	} catch (error) {
		var error;
		var error;
		console.log(error);
	}
}
function readHoisted() {
	try {
		throw 3;
	} catch (error) {
		var error;
	}
	console.log(typeof error, error);
}
unused();
readParameter();
readHoisted();

```

## prints {"mode":"minify","compress":{"toplevel":true},"module":true,"mangle":false}: code

```
try{throw 1}catch(error){}try{throw 2}catch(error){console.log(error)}!function(){try{throw 3}catch(error){var error}console.log(typeof error,error)}();
```
