## tokenizes: tokens

```
try[0,3] {[4,5] }[6,7] catch[8,13] ([14,15] name[15,16] )[16,17] {[18,19] try[21,24] {[25,26] }[28,29] catch[30,35] ([36,37] name[37,38] )[38,39] {[40,41] var[44,47] name[48,49] =[50,51] string[52,55|53,54]="e" ;[55,56] name[59,66] .[66,67] name[67,70] ([70,71] name[71,72] ==/!=/===/!==[73,76] string[77,80|78,79]="e" )[80,81] ;[81,82] }[84,85] }[86,87] name[88,95] .[95,96] name[96,99] ([99,100] name[100,101] ==/!=/===/!==[102,105] name[106,115] ,[115,116] name[117,121] ([121,122] string[122,125|123,124]="e" )[125,126] )[126,127] ;[127,128] function[129,137] name[138,139] ([139,140] )[140,141] {[142,143] try[145,148] {[149,150] }[152,153] catch[154,159] ([160,161] name[161,162] )[162,163] {[164,165] try[168,171] {[172,173] throw[177,182] num[183,184] ;[184,185] }[188,189] catch[190,195] ([196,197] name[197,198] )[198,199] {[200,201] var[205,208] name[209,210] =[211,212] num[213,214] ;[214,215] }[218,219] name[222,223] =[224,225] num[226,227] ;[227,228] }[230,231] return[233,239] [[240,241] name[241,242] ,[242,243] name[244,245] ][245,246] ;[246,247] }[248,249] name[250,257] .[257,258] name[258,261] ([261,262] name[262,263] ([263,264] )[264,265] )[265,266] ;[266,267] end=268
```

## parses: tree

```
Program[0,268] sourceType="module"
  body[0]: TryStatement[0,87]
    block: BlockStatement[4,7]
    handler: CatchClause[8,87]
      param: Identifier[15,16] name="e"
      body: BlockStatement[18,87]
        body: TryStatement[21,85]
          block: BlockStatement[25,29]
          handler: CatchClause[30,85]
            param: Identifier[37,38] name="e"
            body: BlockStatement[40,85]
              body[0]: VariableDeclaration[44,56] kind="var"
                declarations: VariableDeclarator[48,55]
                  id: Identifier[48,49] name="e"
                  init: Literal[52,55] value="e" raw="\"e\""
              body[1]: ExpressionStatement[59,82]
                expression: CallExpression[59,81]
                  callee: MemberExpression[59,70]
                    object: Identifier[59,66] name="console"
                    property: Identifier[67,70] name="log"
                  arguments: BinaryExpression[71,80] operator="==="
                    left: Identifier[71,72] name="e"
                    right: Literal[77,80] value="e" raw="\"e\""
  body[1]: ExpressionStatement[88,128]
    expression: CallExpression[88,127]
      callee: MemberExpression[88,99]
        object: Identifier[88,95] name="console"
        property: Identifier[96,99] name="log"
      arguments[0]: BinaryExpression[100,115] operator="==="
        left: Identifier[100,101] name="e"
        right: Identifier[106,115] name="undefined"
      arguments[1]: CallExpression[117,126]
        callee: Identifier[117,121] name="eval"
        arguments: Literal[122,125] value="e" raw="\"e\""
  body[2]: FunctionDeclaration[129,249]
    id: Identifier[138,139] name="f"
    body: BlockStatement[142,249]
      body[0]: TryStatement[145,231]
        block: BlockStatement[149,153]
        handler: CatchClause[154,231]
          param: Identifier[161,162] name="a"
          body: BlockStatement[164,231]
            body[0]: TryStatement[168,219]
              block: BlockStatement[172,189]
                body: ThrowStatement[177,185]
                  argument: Literal[183,184] value=2 raw="2"
              handler: CatchClause[190,219]
                param: Identifier[197,198] name="a"
                body: BlockStatement[200,219]
                  body: VariableDeclaration[205,215] kind="var"
                    declarations: VariableDeclarator[209,214]
                      id: Identifier[209,210] name="a"
                      init: Literal[213,214] value=3 raw="3"
            body[1]: ExpressionStatement[222,228]
              expression: AssignmentExpression[222,227] operator="="
                left: Identifier[222,223] name="a"
                right: Literal[226,227] value=4 raw="4"
      body[1]: ReturnStatement[233,247]
        argument: ArrayExpression[240,246]
          elements[0]: Identifier[241,242] name="a"
          elements[1]: Identifier[244,245] name="a"
  body[3]: ExpressionStatement[250,267]
    expression: CallExpression[250,266]
      callee: MemberExpression[250,261]
        object: Identifier[250,257] name="console"
        property: Identifier[258,261] name="log"
      arguments: CallExpression[262,265]
        callee: Identifier[262,263] name="f"
```

## prints {"mode":"beautify"}: code

```
try {} catch (e) {
  try {} catch (e) {
    var e = "e";
    console.log(e === "e");
  }
}
console.log(e === undefined, eval("e"));
function f() {
  try {} catch (a) {
    try {
      throw 2;
    } catch (a) {
      var a = 3;
    }
    a = 4;
  }
  return [a, a];
}
console.log(f());
```

## prints {"mode":"minify"}: code

```
try{}catch(e){try{}catch(e){var e="e";console.log(e==="e")}}console.log(e===undefined,eval("e"));function f(){try{}catch(a){try{throw 2}catch(a){var a=3}a=4}return[a,a]}console.log(f());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var e;console.log(e===undefined,eval(`e`));function f(){var a;return[a,a]}console.log(f());
```

## prints {"mode":"copy"}: code

```
try {
} catch (e) {
	try {
	} catch (e) {
		var e = "e";
		console.log(e === "e");
	}
}
console.log(e === undefined, eval("e"));
function f() {
	try {
	} catch (a) {
		try {
			throw 2;
		} catch (a) {
			var a = 3;
		}
		a = 4;
	}
	return [a, a];
}
console.log(f());

```
