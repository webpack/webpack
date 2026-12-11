## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] function[8,16] name[17,18] ([18,19] name[19,20] )[20,21] {[22,23] var[25,28] name[29,30] =[31,32] name[33,34] ([34,35] )[35,36] ;[36,37] name[39,46] .[46,47] name[47,50] ([50,51] {[51,52] name[53,54] :[54,55] name[56,57] }[58,59] )[59,60] ;[60,61] {[63,64] name[67,70] name[71,72] =[73,74] name[75,76] ([76,77] )[77,78] ;[78,79] name[82,89] .[89,90] name[90,93] ([93,94] {[94,95] name[96,97] :[97,98] name[99,100] }[101,102] )[102,103] ;[103,104] try[107,110] {[111,112] throw[116,121] num[122,123] ;[123,124] }[127,128] catch[129,134] ([135,136] name[136,137] )[137,138] {[139,140] var[144,147] name[148,149] =[150,151] name[152,153] ([153,154] )[154,155] ;[155,156] name[160,167] .[167,168] name[168,171] ([171,172] {[172,173] name[174,175] :[175,176] name[177,178] }[179,180] ,[180,181] name[182,183] )[183,184] ;[184,185] }[188,189] }[191,192] }[193,194] ;[194,195] name[196,197] ([197,198] function[198,206] ([207,208] )[208,209] {[210,211] return[213,219] num[220,222] ;[222,223] }[224,225] )[225,226] ;[226,227] end=228
```

## parses: tree

```
Program[0,228] sourceType="module"
  body[0]: VariableDeclaration[0,195] kind="var"
    declarations: VariableDeclarator[4,194]
      id: Identifier[4,5] name="f"
      init: FunctionExpression[8,194]
        id: Identifier[17,18] name="e"
        params: Identifier[19,20] name="p"
        body: BlockStatement[22,194]
          body[0]: VariableDeclaration[25,37] kind="var"
            declarations: VariableDeclarator[29,36]
              id: Identifier[29,30] name="b"
              init: CallExpression[33,36]
                callee: Identifier[33,34] name="p"
          body[1]: ExpressionStatement[39,61]
            expression: CallExpression[39,60]
              callee: MemberExpression[39,50]
                object: Identifier[39,46] name="console"
                property: Identifier[47,50] name="log"
              arguments: ObjectExpression[51,59]
                properties: Property[53,57] kind="init"
                  key: Identifier[53,54] name="b"
                  value: Identifier[56,57] name="b"
          body[2]: BlockStatement[63,192]
            body[0]: VariableDeclaration[67,79] kind="let"
              declarations: VariableDeclarator[71,78]
                id: Identifier[71,72] name="a"
                init: CallExpression[75,78]
                  callee: Identifier[75,76] name="p"
            body[1]: ExpressionStatement[82,104]
              expression: CallExpression[82,103]
                callee: MemberExpression[82,93]
                  object: Identifier[82,89] name="console"
                  property: Identifier[90,93] name="log"
                arguments: ObjectExpression[94,102]
                  properties: Property[96,100] kind="init"
                    key: Identifier[96,97] name="x"
                    value: Identifier[99,100] name="a"
            body[2]: TryStatement[107,189]
              block: BlockStatement[111,128]
                body: ThrowStatement[116,124]
                  argument: Literal[122,123] value=1 raw="1"
              handler: CatchClause[129,189]
                param: Identifier[136,137] name="e"
                body: BlockStatement[139,189]
                  body[0]: VariableDeclaration[144,156] kind="var"
                    declarations: VariableDeclarator[148,155]
                      id: Identifier[148,149] name="e"
                      init: CallExpression[152,155]
                        callee: Identifier[152,153] name="p"
                  body[1]: ExpressionStatement[160,185]
                    expression: CallExpression[160,184]
                      callee: MemberExpression[160,171]
                        object: Identifier[160,167] name="console"
                        property: Identifier[168,171] name="log"
                      arguments[0]: ObjectExpression[172,180]
                        properties: Property[174,178] kind="init"
                          key: Identifier[174,175] name="x"
                          value: Identifier[177,178] name="e"
                      arguments[1]: Identifier[182,183] name="a"
  body[1]: ExpressionStatement[196,227]
    expression: CallExpression[196,226]
      callee: Identifier[196,197] name="f"
      arguments: FunctionExpression[198,225]
        body: BlockStatement[210,225]
          body: ReturnStatement[213,223]
            argument: Literal[220,222] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
var f =
  function e(p) {
    var b = p();
    console.log({ b: b });
    {
      let a = p();
      console.log({ x: a });
      try {
        throw 1;
      } catch (e) {
        var e = p();
        console.log({ x: e }, a);
      }
    }
  };
f(
  function() {
    return 42;
  }
);
```

## prints {"mode":"minify"}: code

```
var f=function e(p){var b=p();console.log({b:b});{let a=p();console.log({x:a});try{throw 1}catch(e){var e=p();console.log({x:e},a)}}};f(function(){return 42});
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2015}: code

```
var f=function(o){var b=o();console.log({b});{let x=o();console.log({x});try{throw 1}catch(e){var e=o();console.log({x:e},x)}}};f(function(){return 42});
```

## prints {"mode":"copy"}: code

```
var f = function e(p) {
	var b = p();
	console.log({ b: b });
	{
		let a = p();
		console.log({ x: a });
		try {
			throw 1;
		} catch (e) {
			var e = p();
			console.log({ x: e }, a);
		}
	}
};
f(function () {
	return 42;
});

```
