## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] )[18,19] {[20,21] name[23,26] ([26,27] ([27,28] )[28,29] =>[30,32] name[33,34] )[34,35] ;[35,36] {[38,39] name[42,45] name[46,47] =[48,49] name[50,51] ([51,52] )[52,53] ;[53,54] name[57,60] ([60,61] name[61,62] )[62,63] ;[63,64] return[67,73] name[74,75] ;[75,76] var[79,82] name[83,84] =[85,86] name[87,88] ([88,89] )[89,90] ;[90,91] }[93,94] name[96,100] ([100,101] )[101,102] ;[102,103] }[104,105] export[106,112] function[113,121] name[122,130] ([130,131] )[131,132] {[133,134] name[136,139] ([139,140] ([140,141] )[141,142] =>[143,145] name[146,164] )[164,165] ;[165,166] {[168,169] name[172,175] name[176,177] =[178,179] name[180,181] ([181,182] )[182,183] ;[183,184] name[187,190] ([190,191] name[191,192] )[192,193] ;[193,194] return[197,203] name[204,205] ;[205,206] var[209,212] name[213,231] =[232,233] name[234,235] ([235,236] )[236,237] ;[237,238] }[240,241] }[242,243] end=244
```

## parses: tree

```
Program[0,244] sourceType="module"
  body[0]: ExportNamedDeclaration[0,105]
    declaration: FunctionDeclaration[7,105]
      id: Identifier[16,17] name="f"
      body: BlockStatement[20,105]
        body[0]: ExpressionStatement[23,36]
          expression: CallExpression[23,35]
            callee: Identifier[23,26] name="use"
            arguments: ArrowFunctionExpression[27,34] expression
              body: Identifier[33,34] name="x"
        body[1]: BlockStatement[38,94]
          body[0]: VariableDeclaration[42,54] kind="let"
            declarations: VariableDeclarator[46,53]
              id: Identifier[46,47] name="a"
              init: CallExpression[50,53]
                callee: Identifier[50,51] name="g"
          body[1]: ExpressionStatement[57,64]
            expression: CallExpression[57,63]
              callee: Identifier[57,60] name="use"
              arguments: Identifier[61,62] name="a"
          body[2]: ReturnStatement[67,76]
            argument: Identifier[74,75] name="a"
          body[3]: VariableDeclaration[79,91] kind="var"
            declarations: VariableDeclarator[83,90]
              id: Identifier[83,84] name="x"
              init: CallExpression[87,90]
                callee: Identifier[87,88] name="h"
        body[2]: ExpressionStatement[96,103]
          expression: CallExpression[96,102]
            callee: Identifier[96,100] name="tail"
  body[1]: ExportNamedDeclaration[106,243]
    declaration: FunctionDeclaration[113,243]
      id: Identifier[122,130] name="longName"
      body: BlockStatement[133,243]
        body[0]: ExpressionStatement[136,166]
          expression: CallExpression[136,165]
            callee: Identifier[136,139] name="use"
            arguments: ArrowFunctionExpression[140,164] expression
              body: Identifier[146,164] name="longUndefinedValue"
        body[1]: BlockStatement[168,241]
          body[0]: VariableDeclaration[172,184] kind="let"
            declarations: VariableDeclarator[176,183]
              id: Identifier[176,177] name="a"
              init: CallExpression[180,183]
                callee: Identifier[180,181] name="g"
          body[1]: ExpressionStatement[187,194]
            expression: CallExpression[187,193]
              callee: Identifier[187,190] name="use"
              arguments: Identifier[191,192] name="a"
          body[2]: ReturnStatement[197,206]
            argument: Identifier[204,205] name="a"
          body[3]: VariableDeclaration[209,238] kind="var"
            declarations: VariableDeclarator[213,237]
              id: Identifier[213,231] name="longUndefinedValue"
              init: CallExpression[234,237]
                callee: Identifier[234,235] name="h"
```

## prints {"mode":"beautify"}: code

```
export function f() {
  use(() => x);
  {
    let a = g();
    use(a);
    return a;
    var x = h();
  }
  tail();
}
export function longName() {
  use(() => longUndefinedValue);
  {
    let a = g();
    use(a);
    return a;
    var longUndefinedValue = h();
  }
}
```

## prints {"mode":"minify"}: code

```
export function f(){use(()=>x);{let a=g();use(a);return a;var x=h()}tail()}export function longName(){use(()=>longUndefinedValue);{let a=g();use(a);return a;var longUndefinedValue=h()}}
```

## prints {"mode":"minify","module":true,"ecma":2020,"compress":{"ecma":2020},"mangle":true}: code

```
export function f(){use(()=>e);{let t=g();return use(t),t;var e}}export function longName(){use(()=>e);{let t=g();return use(t),t;var e}}
```

## prints {"mode":"minify","module":true,"ecma":2020,"compress":{"ecma":2020},"mangle":false}: code

```
export function f(){use(()=>x);{let a=g();return use(a),a;var x}}export function longName(){use(()=>{});{let a=g();return use(a),a;var longUndefinedValue}}
```

## prints {"mode":"copy"}: code

```
export function f() {
	use(() => x);
	{
		let a = g();
		use(a);
		return a;
		var x = h();
	}
	tail();
}
export function longName() {
	use(() => longUndefinedValue);
	{
		let a = g();
		use(a);
		return a;
		var longUndefinedValue = h();
	}
}

```
