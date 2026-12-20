## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,16] ,[16,17] name[18,22] )[22,23] {[24,25] name[27,30] name[31,32] =[33,34] function[35,43] ([44,45] )[45,46] {[47,48] return[51,57] name[58,59] ;[59,60] }[62,63] ;[63,64] name[66,69] name[70,71] =[72,73] name[74,75] ;[75,76] function[78,86] name[87,92] ([92,93] )[93,94] {[95,96] return[99,105] name[106,107] ;[107,108] }[110,111] function[113,121] name[122,129] ([129,130] name[130,131] )[131,132] {[133,134] return[137,143] [[144,145] name[145,146] ,[146,147] name[148,149] ,[149,150] name[151,156] ([156,157] )[157,158] ([158,159] )[159,160] ][160,161] ;[161,162] }[164,165] return[167,173] name[174,181] ([181,182] name[182,186] ([186,187] )[187,188] )[188,189] ;[189,190] }[191,192] name[193,200] .[200,201] name[201,204] ([204,205] name[205,210] ([210,211] num[211,212] ,[212,213] ([214,215] )[215,216] =>[217,219] num[220,221] )[221,222] ,[222,223] name[224,229] ([229,230] num[230,231] ,[231,232] ([233,234] )[234,235] =>[236,238] num[239,240] )[240,241] )[241,242] ;[242,243] end=244
```

## parses: tree

```
Program[0,244] sourceType="module"
  body[0]: FunctionDeclaration[0,192]
    id: Identifier[9,14] name="outer"
    params[0]: Identifier[15,16] name="s"
    params[1]: Identifier[18,22] name="next"
    body: BlockStatement[24,192]
      body[0]: VariableDeclaration[27,64] kind="let"
        declarations: VariableDeclarator[31,63]
          id: Identifier[31,32] name="g"
          init: FunctionExpression[35,63]
            body: BlockStatement[47,63]
              body: ReturnStatement[51,60]
                argument: Identifier[58,59] name="s"
      body[1]: VariableDeclaration[66,76] kind="let"
        declarations: VariableDeclarator[70,75]
          id: Identifier[70,71] name="h"
          init: Identifier[74,75] name="g"
      body[2]: FunctionDeclaration[78,111]
        id: Identifier[87,92] name="build"
        body: BlockStatement[95,111]
          body: ReturnStatement[99,108]
            argument: Identifier[106,107] name="g"
      body[3]: FunctionDeclaration[113,165]
        id: Identifier[122,129] name="prepare"
        params: Identifier[130,131] name="s"
        body: BlockStatement[133,165]
          body: ReturnStatement[137,162]
            argument: ArrayExpression[144,161]
              elements[0]: Identifier[145,146] name="s"
              elements[1]: Identifier[148,149] name="s"
              elements[2]: CallExpression[151,160]
                callee: CallExpression[151,158]
                  callee: Identifier[151,156] name="build"
      body[4]: ReturnStatement[167,190]
        argument: CallExpression[174,189]
          callee: Identifier[174,181] name="prepare"
          arguments: CallExpression[182,188]
            callee: Identifier[182,186] name="next"
  body[1]: ExpressionStatement[193,243]
    expression: CallExpression[193,242]
      callee: MemberExpression[193,204]
        object: Identifier[193,200] name="console"
        property: Identifier[201,204] name="log"
      arguments[0]: CallExpression[205,222]
        callee: Identifier[205,210] name="outer"
        arguments[0]: Literal[211,212] value=1 raw="1"
        arguments[1]: ArrowFunctionExpression[214,221] expression
          body: Literal[220,221] value=2 raw="2"
      arguments[1]: CallExpression[224,241]
        callee: Identifier[224,229] name="outer"
        arguments[0]: Literal[230,231] value=3 raw="3"
        arguments[1]: ArrowFunctionExpression[233,240] expression
          body: Literal[239,240] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
function outer(s, next) {
  let g = function () {
    return s;
  };
  let h = g;
  function build() {
    return g;
  }
  function prepare(s) {
    return [s, s, build()()];
  }
  return prepare(next());
}
console.log(outer(1, () => 2), outer(3, () => 4));
```

## prints {"mode":"minify"}: code

```
function outer(s,next){let g=function(){return s};let h=g;function build(){return g}function prepare(s){return[s,s,build()()]}return prepare(next())}console.log(outer(1,()=>2),outer(3,()=>4));
```

## prints {"mode":"copy"}: code

```
function outer(s, next) {
	let g = function () {
		return s;
	};
	let h = g;
	function build() {
		return g;
	}
	function prepare(s) {
		return [s, s, build()()];
	}
	return prepare(next());
}
console.log(outer(1, () => 2), outer(3, () => 4));

```
