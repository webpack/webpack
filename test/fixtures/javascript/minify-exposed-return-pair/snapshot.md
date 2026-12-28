## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] name[18,27] )[27,28] {[29,30] {[32,33] if[36,38] ([39,40] name[40,49] )[49,50] return[51,57] name[58,63] ([63,64] )[64,65] ;[65,66] function[69,77] name[78,83] ([83,84] )[84,85] {[86,87] return[88,94] num[95,96] ;[96,97] }[98,99] }[101,102] return[104,110] name[111,115] ([115,116] )[116,117] ;[117,118] }[119,120] export[121,127] function[128,136] name[137,144] ([144,145] name[145,154] ,[154,155] name[156,162] )[162,163] {[164,165] {[167,168] if[171,173] ([174,175] name[175,184] )[184,185] return[186,192] name[193,198] ([198,199] )[199,200] ;[200,201] function[204,212] name[213,218] ([218,219] )[219,220] {[221,222] return[223,229] name[230,236] .[236,237] name[237,243] ([243,244] )[244,245] ;[245,246] }[247,248] }[250,251] return[253,259] name[260,266] .[266,267] name[267,271] ([271,272] )[272,273] ;[273,274] }[275,276] export[277,283] function[284,292] name[293,300] ([300,301] name[301,310] )[310,311] {[312,313] {[315,316] name[319,322] name[323,328] =[329,330] name[331,335] ([335,336] )[336,337] ;[337,338] if[341,343] ([344,345] name[345,354] )[354,355] return[356,362] name[363,368] ;[368,369] }[371,372] return[374,380] name[381,385] ([385,386] )[386,387] ;[387,388] }[389,390] export[391,397] function[398,406] name[407,416] ([416,417] name[417,426] )[426,427] {[428,429] try[431,434] {[435,436] if[439,441] ([442,443] name[443,452] )[452,453] return[454,460] num[461,462] ;[462,463] }[465,466] finally[467,474] {[475,476] name[479,483] ([483,484] )[484,485] ;[485,486] }[488,489] return[491,497] name[498,502] ([502,503] )[503,504] ;[504,505] }[506,507] end=508
```

## parses: tree

```
Program[0,508] sourceType="module"
  body[0]: ExportNamedDeclaration[0,120]
    declaration: FunctionDeclaration[7,120]
      id: Identifier[16,17] name="f"
      params: Identifier[18,27] name="condition"
      body: BlockStatement[29,120]
        body[0]: BlockStatement[32,102]
          body[0]: IfStatement[36,66]
            test: Identifier[40,49] name="condition"
            consequent: ReturnStatement[51,66]
              argument: CallExpression[58,65]
                callee: Identifier[58,63] name="value"
          body[1]: FunctionDeclaration[69,99]
            id: Identifier[78,83] name="value"
            body: BlockStatement[86,99]
              body: ReturnStatement[88,97]
                argument: Literal[95,96] value=1 raw="1"
        body[1]: ReturnStatement[104,118]
          argument: CallExpression[111,117]
            callee: Identifier[111,115] name="tail"
  body[1]: ExportNamedDeclaration[121,276]
    declaration: FunctionDeclaration[128,276]
      id: Identifier[137,144] name="methods"
      params[0]: Identifier[145,154] name="condition"
      params[1]: Identifier[156,162] name="object"
      body: BlockStatement[164,276]
        body[0]: BlockStatement[167,251]
          body[0]: IfStatement[171,201]
            test: Identifier[175,184] name="condition"
            consequent: ReturnStatement[186,201]
              argument: CallExpression[193,200]
                callee: Identifier[193,198] name="value"
          body[1]: FunctionDeclaration[204,248]
            id: Identifier[213,218] name="value"
            body: BlockStatement[221,248]
              body: ReturnStatement[223,246]
                argument: CallExpression[230,245]
                  callee: MemberExpression[230,243]
                    object: Identifier[230,236] name="object"
                    property: Identifier[237,243] name="method"
        body[1]: ReturnStatement[253,274]
          argument: CallExpression[260,273]
            callee: MemberExpression[260,271]
              object: Identifier[260,266] name="object"
              property: Identifier[267,271] name="tail"
  body[2]: ExportNamedDeclaration[277,390]
    declaration: FunctionDeclaration[284,390]
      id: Identifier[293,300] name="lexical"
      params: Identifier[301,310] name="condition"
      body: BlockStatement[312,390]
        body[0]: BlockStatement[315,372]
          body[0]: VariableDeclaration[319,338] kind="let"
            declarations: VariableDeclarator[323,337]
              id: Identifier[323,328] name="value"
              init: CallExpression[331,337]
                callee: Identifier[331,335] name="mark"
          body[1]: IfStatement[341,369]
            test: Identifier[345,354] name="condition"
            consequent: ReturnStatement[356,369]
              argument: Identifier[363,368] name="value"
        body[1]: ReturnStatement[374,388]
          argument: CallExpression[381,387]
            callee: Identifier[381,385] name="tail"
  body[3]: ExportNamedDeclaration[391,507]
    declaration: FunctionDeclaration[398,507]
      id: Identifier[407,416] name="finalized"
      params: Identifier[417,426] name="condition"
      body: BlockStatement[428,507]
        body[0]: TryStatement[431,489]
          block: BlockStatement[435,466]
            body: IfStatement[439,463]
              test: Identifier[443,452] name="condition"
              consequent: ReturnStatement[454,463]
                argument: Literal[461,462] value=1 raw="1"
          finalizer: BlockStatement[475,489]
            body: ExpressionStatement[479,486]
              expression: CallExpression[479,485]
                callee: Identifier[479,483] name="mark"
        body[1]: ReturnStatement[491,505]
          argument: CallExpression[498,504]
            callee: Identifier[498,502] name="tail"
```

## prints {"mode":"beautify"}: code

```
export function f(condition) {
  {
    if (condition) return value();
    function value() {
      return 1;
    }
  }
  return tail();
}
export function methods(condition, object) {
  {
    if (condition) return value();
    function value() {
      return object.method();
    }
  }
  return object.tail();
}
export function lexical(condition) {
  {
    let value = mark();
    if (condition) return value;
  }
  return tail();
}
export function finalized(condition) {
  try {
    if (condition) return 1;
  } finally {
    mark();
  }
  return tail();
}
```

## prints {"mode":"minify"}: code

```
export function f(condition){{if(condition)return value();function value(){return 1}}return tail()}export function methods(condition,object){{if(condition)return value();function value(){return object.method()}}return object.tail()}export function lexical(condition){{let value=mark();if(condition)return value}return tail()}export function finalized(condition){try{if(condition)return 1}finally{mark()}return tail()}
```

## prints {"mode":"minify","module":true,"ecma":2020,"compress":{"ecma":2020},"mangle":true}: code

```
export function f(t){return t?1:tail()}export function methods(t,r){return t?r.method():r.tail()}export function lexical(t){{let r=mark();if(t)return r}return tail()}export function finalized(t){try{if(t)return 1}finally{mark()}return tail()}
```

## prints {"mode":"minify","module":true,"ecma":2020,"compress":{"ecma":2020},"mangle":false}: code

```
export function f(condition){return condition?1:tail()}export function methods(condition,object){return condition?object.method():object.tail()}export function lexical(condition){{let value=mark();if(condition)return value}return tail()}export function finalized(condition){try{if(condition)return 1}finally{mark()}return tail()}
```

## prints {"mode":"minify","module":true,"ecma":2020,"compress":{"ecma":2020,"conditionals":false},"mangle":false}: code

```
export function f(condition){if(condition)return 1;return tail()}export function methods(condition,object){if(condition)return object.method();return object.tail()}export function lexical(condition){{let value=mark();if(condition)return value}return tail()}export function finalized(condition){try{if(condition)return 1}finally{mark()}return tail()}
```

## prints {"mode":"minify","module":true,"ecma":2020,"compress":{"ecma":2020,"if_return":false},"mangle":false}: code

```
export function f(condition){if(condition)return 1;return tail()}export function methods(condition,object){if(condition)return object.method();return object.tail()}export function lexical(condition){{let value=mark();if(condition)return value}return tail()}export function finalized(condition){try{if(condition)return 1}finally{mark()}return tail()}
```

## prints {"mode":"copy"}: code

```
export function f(condition) {
	{
		if (condition) return value();
		function value() { return 1; }
	}
	return tail();
}
export function methods(condition, object) {
	{
		if (condition) return value();
		function value() { return object.method(); }
	}
	return object.tail();
}
export function lexical(condition) {
	{
		let value = mark();
		if (condition) return value;
	}
	return tail();
}
export function finalized(condition) {
	try {
		if (condition) return 1;
	} finally {
		mark();
	}
	return tail();
}

```
