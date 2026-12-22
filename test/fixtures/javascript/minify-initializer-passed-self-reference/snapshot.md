## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,19] )[19,20] {[21,22] function[24,32] name[33,37] ([37,38] name[38,43] )[43,44] {[45,46] return[49,55] name[56,62] ([62,63] name[63,67] ,[67,68] name[69,74] )[74,75] ;[75,76] }[78,79] const[81,86] name[87,93] =[94,95] name[96,100] ([100,101] num[101,102] )[102,103] ;[103,104] return[106,112] name[113,119] ;[119,120] }[121,122] name[123,130] .[130,131] name[131,134] ([134,135] name[135,138] ([138,139] ([139,140] name[140,142] ,[142,143] name[144,145] )[145,146] =>[147,149] name[150,152] .[152,153] name[153,159] +/-[160,161] name[162,163] )[163,164] )[164,165] ;[165,166] end=167
```

## parses: tree

```
Program[0,167] sourceType="module"
  body[0]: FunctionDeclaration[0,122]
    id: Identifier[9,12] name="run"
    params: Identifier[13,19] name="accept"
    body: BlockStatement[21,122]
      body[0]: FunctionDeclaration[24,79]
        id: Identifier[33,37] name="load"
        params: Identifier[38,43] name="value"
        body: BlockStatement[45,79]
          body: ReturnStatement[49,76]
            argument: CallExpression[56,75]
              callee: Identifier[56,62] name="accept"
              arguments[0]: Identifier[63,67] name="load"
              arguments[1]: Identifier[69,74] name="value"
      body[1]: VariableDeclaration[81,104] kind="const"
        declarations: VariableDeclarator[87,103]
          id: Identifier[87,93] name="result"
          init: CallExpression[96,103]
            callee: Identifier[96,100] name="load"
            arguments: Literal[101,102] value=2 raw="2"
      body[2]: ReturnStatement[106,120]
        argument: Identifier[113,119] name="result"
  body[1]: ExpressionStatement[123,166]
    expression: CallExpression[123,165]
      callee: MemberExpression[123,134]
        object: Identifier[123,130] name="console"
        property: Identifier[131,134] name="log"
      arguments: CallExpression[135,164]
        callee: Identifier[135,138] name="run"
        arguments: ArrowFunctionExpression[139,163] expression
          params[0]: Identifier[140,142] name="fn"
          params[1]: Identifier[144,145] name="n"
          body: BinaryExpression[150,163] operator="+"
            left: MemberExpression[150,159]
              object: Identifier[150,152] name="fn"
              property: Identifier[153,159] name="length"
            right: Identifier[162,163] name="n"
```

## prints {"mode":"beautify"}: code

```
function run(accept) {
  function load(value) {
    return accept(load, value);
  }
  const result = load(2);
  return result;
}
console.log(run((fn, n) => fn.length + n));
```

## prints {"mode":"minify"}: code

```
function run(accept){function load(value){return accept(load,value)}const result=load(2);return result}console.log(run((fn,n)=>fn.length+n));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function run(accept){return function load(value){return accept(load,value)}(2)}console.log(run((fn,n)=>fn.length+n));
```

## prints {"mode":"copy"}: code

```
function run(accept) {
	function load(value) {
		return accept(load, value);
	}
	const result = load(2);
	return result;
}
console.log(run((fn, n) => fn.length + n));

```
