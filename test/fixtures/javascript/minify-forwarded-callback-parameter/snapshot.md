## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] ,[21,22] name[23,30] )[30,31] {[32,33] return[35,41] [[42,43] name[43,50] .[50,51] name[51,54] ][54,55] .[55,56] name[56,63] ([63,64] name[64,72] =>[73,75] name[76,84] ([84,85] name[85,90] ,[90,91] name[92,99] )[99,100] )[100,101] ;[101,102] }[103,104] export[105,111] name[112,117] function[118,126] name[127,136] ([136,137] name[137,142] )[142,143] {[144,145] return[147,153] name[154,159] name[160,166] ([166,167] name[167,172] )[172,173] ;[173,174] }[175,176] name[177,186] ([186,187] num[187,189] )[189,190] ;[190,191] end=192
```

## parses: tree

```
Program[0,192] sourceType="module"
  body[0]: FunctionDeclaration[0,104]
    id: Identifier[9,15] name="render"
    params[0]: Identifier[16,21] name="input"
    params[1]: Identifier[23,30] name="options"
    body: BlockStatement[32,104]
      body: ReturnStatement[35,102]
        argument: CallExpression[42,101]
          callee: MemberExpression[42,63]
            object: ArrayExpression[42,55]
              elements: MemberExpression[43,54]
                object: Identifier[43,50] name="console"
                property: Identifier[51,54] name="log"
            property: Identifier[56,63] name="forEach"
          arguments: ArrowFunctionExpression[64,100] expression
            params: Identifier[64,72] name="callback"
            body: CallExpression[76,100]
              callee: Identifier[76,84] name="callback"
              arguments[0]: Identifier[85,90] name="input"
              arguments[1]: Identifier[92,99] name="options"
  body[1]: ExportNamedDeclaration[105,176]
    declaration: FunctionDeclaration[112,176] async
      id: Identifier[127,136] name="prerender"
      params: Identifier[137,142] name="input"
      body: BlockStatement[144,176]
        body: ReturnStatement[147,174]
          argument: AwaitExpression[154,173]
            argument: CallExpression[160,173]
              callee: Identifier[160,166] name="render"
              arguments: Identifier[167,172] name="input"
  body[2]: ExpressionStatement[177,191]
    expression: CallExpression[177,190]
      callee: Identifier[177,186] name="prerender"
      arguments: Literal[187,189] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
function render(input, options) {
  return [console.log].forEach((callback) => callback(input, options));
}
export async function prerender(input) {
  return await render(input);
}
prerender(42);
```

## prints {"mode":"minify"}: code

```
function render(input,options){return[console.log].forEach(callback=>callback(input,options))}export async function prerender(input){return await render(input)}prerender(42);
```

## prints {"mode":"minify","compress":{"toplevel":true},"module":true,"mangle":false}: code

```
export async function prerender(input){return await[console.log].forEach(callback=>callback(input,void 0))}prerender(42);
```

## prints {"mode":"copy"}: code

```
function render(input, options) {
	return [console.log].forEach(callback => callback(input, options));
}
export async function prerender(input) {
	return await render(input);
}
prerender(42);

```
