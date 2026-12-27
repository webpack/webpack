## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,22] )[22,23] {[24,25] try[27,30] {[31,32] throw[35,40] name[41,46] ;[46,47] }[49,50] catch[51,56] ([57,58] name[58,65] )[65,66] {[67,68] var[71,74] name[75,82] =[83,84] name[85,92] +/-[93,94] num[95,96] ;[96,97] return[100,106] function[107,115] ([116,117] name[117,122] )[122,123] {[124,125] return[129,135] [[136,137] name[137,144] ,[144,145] name[146,151] ,[151,152] name[153,158] ][158,159] ;[159,160] }[163,164] ;[164,165] }[167,168] }[169,170] function[171,179] name[180,191] ([191,192] name[192,197] ,[197,198] name[199,205] )[205,206] {[207,208] return[210,216] name[217,222] +/-[223,224] name[225,231] ;[231,232] }[233,234] name[235,242] .[242,243] name[243,246] ([246,247] name[247,254] ([254,255] num[255,256] )[256,257] ([257,258] num[258,259] )[259,260] ,[260,261] name[262,273] ([273,274] num[274,275] ,[275,276] num[277,278] )[278,279] )[279,280] ;[280,281] end=282
```

## parses: tree

```
Program[0,282] sourceType="module"
  body[0]: FunctionDeclaration[0,170]
    id: Identifier[9,16] name="capture"
    params: Identifier[17,22] name="value"
    body: BlockStatement[24,170]
      body: TryStatement[27,168]
        block: BlockStatement[31,50]
          body: ThrowStatement[35,47]
            argument: Identifier[41,46] name="value"
        handler: CatchClause[51,168]
          param: Identifier[58,65] name="problem"
          body: BlockStatement[67,168]
            body[0]: VariableDeclaration[71,97] kind="var"
              declarations: VariableDeclarator[75,96]
                id: Identifier[75,82] name="problem"
                init: BinaryExpression[85,96] operator="+"
                  left: Identifier[85,92] name="problem"
                  right: Literal[95,96] value=1 raw="1"
            body[1]: ReturnStatement[100,165]
              argument: FunctionExpression[107,164]
                params: Identifier[117,122] name="other"
                body: BlockStatement[124,164]
                  body: ReturnStatement[129,160]
                    argument: ArrayExpression[136,159]
                      elements[0]: Identifier[137,144] name="problem"
                      elements[1]: Identifier[146,151] name="value"
                      elements[2]: Identifier[153,158] name="other"
  body[1]: FunctionDeclaration[171,234]
    id: Identifier[180,191] name="independent"
    params[0]: Identifier[192,197] name="first"
    params[1]: Identifier[199,205] name="second"
    body: BlockStatement[207,234]
      body: ReturnStatement[210,232]
        argument: BinaryExpression[217,231] operator="+"
          left: Identifier[217,222] name="first"
          right: Identifier[225,231] name="second"
  body[2]: ExpressionStatement[235,281]
    expression: CallExpression[235,280]
      callee: MemberExpression[235,246]
        object: Identifier[235,242] name="console"
        property: Identifier[243,246] name="log"
      arguments[0]: CallExpression[247,260]
        callee: CallExpression[247,257]
          callee: Identifier[247,254] name="capture"
          arguments: Literal[255,256] value=2 raw="2"
        arguments: Literal[258,259] value=4 raw="4"
      arguments[1]: CallExpression[262,279]
        callee: Identifier[262,273] name="independent"
        arguments[0]: Literal[274,275] value=5 raw="5"
        arguments[1]: Literal[277,278] value=6 raw="6"
```

## prints {"mode":"beautify"}: code

```
function capture(value) {
  try {
    throw value;
  } catch (problem) {
    var problem = problem + 1;
    return function (other) {
      return [problem, value, other];
    };
  }
}
function independent(first, second) {
  return first + second;
}
console.log(capture(2)(4), independent(5, 6));
```

## prints {"mode":"minify"}: code

```
function capture(value){try{throw value}catch(problem){var problem=problem+1;return function(other){return[problem,value,other]}}}function independent(first,second){return first+second}console.log(capture(2)(4),independent(5,6));
```

## prints {"mode":"minify","compress":true,"mangle":true,"module":false}: code

```
function capture(e){try{throw e}catch(r){var r=r+1;return function(n){return[r,e,n]}}}function independent(e,r){return e+r}console.log(capture(2)(4),independent(5,6));
```

## prints {"mode":"copy"}: code

```
function capture(value) {
	try {
		throw value;
	} catch (problem) {
		var problem = problem + 1;
		return function (other) {
			return [problem, value, other];
		};
	}
}
function independent(first, second) {
	return first + second;
}
console.log(capture(2)(4), independent(5, 6));

```
