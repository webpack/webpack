## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] )[18,19] {[20,21] name[23,26] name[27,32] =[33,34] name[35,39] ([39,40] )[40,41] ;[41,42] name[44,48] ([48,49] name[49,54] ,[54,55] name[56,61] )[61,62] ;[62,63] {[65,66] name[69,72] name[73,78] =[79,80] name[81,85] ([85,86] )[86,87] ;[87,88] name[91,95] ([95,96] name[96,101] ,[101,102] name[103,108] )[108,109] ;[109,110] name[113,117] ([117,118] name[118,123] )[123,124] ;[124,125] }[127,128] name[130,134] ([134,135] name[135,140] )[140,141] ;[141,142] }[143,144] end=145
```

## parses: tree

```
Program[0,145] sourceType="module"
  body: ExportNamedDeclaration[0,144]
    declaration: FunctionDeclaration[7,144]
      id: Identifier[16,17] name="f"
      body: BlockStatement[20,144]
        body[0]: VariableDeclaration[23,42] kind="let"
          declarations: VariableDeclarator[27,41]
            id: Identifier[27,32] name="outer"
            init: CallExpression[35,41]
              callee: Identifier[35,39] name="read"
        body[1]: ExpressionStatement[44,63]
          expression: CallExpression[44,62]
            callee: Identifier[44,48] name="sink"
            arguments[0]: Identifier[49,54] name="outer"
            arguments[1]: Identifier[56,61] name="outer"
        body[2]: BlockStatement[65,128]
          body[0]: VariableDeclaration[69,88] kind="let"
            declarations: VariableDeclarator[73,87]
              id: Identifier[73,78] name="inner"
              init: CallExpression[81,87]
                callee: Identifier[81,85] name="read"
          body[1]: ExpressionStatement[91,110]
            expression: CallExpression[91,109]
              callee: Identifier[91,95] name="sink"
              arguments[0]: Identifier[96,101] name="inner"
              arguments[1]: Identifier[103,108] name="inner"
          body[2]: ExpressionStatement[113,125]
            expression: CallExpression[113,124]
              callee: Identifier[113,117] name="mark"
              arguments: Identifier[118,123] name="inner"
        body[3]: ExpressionStatement[130,142]
          expression: CallExpression[130,141]
            callee: Identifier[130,134] name="last"
            arguments: Identifier[135,140] name="outer"
```

## prints {"mode":"beautify"}: code

```
export function f() {
  let outer = read();
  sink(outer, outer);
  {
    let inner = read();
    sink(inner, inner);
    mark(inner);
  }
  last(outer);
}
```

## prints {"mode":"minify"}: code

```
export function f(){let outer=read();sink(outer,outer);{let inner=read();sink(inner,inner);mark(inner)}last(outer)}
```

## prints {"mode":"minify","compress":{},"mangle":{},"visit":{"types":["CallExpression"],"exit":true,"at":[{"type":"CallExpression","nth":5,"do":"replaceWith","args":[{"node":"arguments:0"},{"node":"ancestor:1 body:2 body:2 expression arguments:0"}]}]}}: code

```
export function f(){let outer=read();sink(outer,outer);{let inner=read();sink(inner,inner),mark(outer)}last()}
```

## prints {"mode":"minify","compress":{},"mangle":{},"visit":{"types":["CallExpression"],"exit":true,"at":[{"type":"CallExpression","nth":5,"do":"replaceWith","args":[{"node":"arguments:0"},{"node":"ancestor:1 body:2 body:2 expression arguments:0"}]}]}}: visits

```
CallExpression[35,41]
/CallExpression
CallExpression[44,62]
/CallExpression
CallExpression[81,87]
/CallExpression
CallExpression[91,109]
/CallExpression
CallExpression[113,124]
/CallExpression
CallExpression[130,141] !replaceWith
/CallExpression
```

## prints {"mode":"minify","mangle":{},"visit":{"types":["CallExpression"],"exit":true,"at":[{"type":"CallExpression","nth":5,"do":"replaceWith","args":[{"node":"arguments:0"},{"node":"ancestor:1 body:2 body:2 expression arguments:0"}]}]}}: code

```
export function f(){let outer=read();sink(outer,outer);{let inner=read();sink(inner,inner),mark(outer)}last()}
```

## prints {"mode":"minify","mangle":{},"visit":{"types":["CallExpression"],"exit":true,"at":[{"type":"CallExpression","nth":5,"do":"replaceWith","args":[{"node":"arguments:0"},{"node":"ancestor:1 body:2 body:2 expression arguments:0"}]}]}}: visits

```
CallExpression[35,41]
/CallExpression
CallExpression[44,62]
/CallExpression
CallExpression[81,87]
/CallExpression
CallExpression[91,109]
/CallExpression
CallExpression[113,124]
/CallExpression
CallExpression[130,141] !replaceWith
/CallExpression
```

## prints {"mode":"minify","compress":{},"mangle":{},"visit":{"types":["CallExpression"],"exit":true,"at":[{"type":"CallExpression","nth":5,"do":"insert","args":["before",{"node":"arguments:0"},{"node":"ancestor:1 body:2 body:2 expression arguments:0"}]}]}}: code

```
export function f(){let outer=read();sink(outer,outer);{let e=read();sink(e,e),mark(outer,e)}last()}
```

## prints {"mode":"minify","compress":{},"mangle":{},"visit":{"types":["CallExpression"],"exit":true,"at":[{"type":"CallExpression","nth":5,"do":"insert","args":["before",{"node":"arguments:0"},{"node":"ancestor:1 body:2 body:2 expression arguments:0"}]}]}}: visits

```
CallExpression[35,41]
/CallExpression
CallExpression[44,62]
/CallExpression
CallExpression[81,87]
/CallExpression
CallExpression[91,109]
/CallExpression
CallExpression[113,124]
/CallExpression
CallExpression[130,141] !insert
/CallExpression
```

## prints {"mode":"copy"}: code

```
export function f() {
	let outer = read();
	sink(outer, outer);
	{
		let inner = read();
		sink(inner, inner);
		mark(inner);
	}
	last(outer);
}

```

## prints {"mode":"minify","mangle":{},"visit":{"types":["Program"],"at":[{"type":"Program","do":"replaceWith","args":[{"node":"body:0 declaration body:0 body:3 expression arguments:0"},{"node":"body:0 declaration body:0 body:2 body:2 expression arguments:0"}]}]},"compress":false}: code

```
export function f(){let e=read();sink(e,e);{let n=read();sink(n,n);mark(e)}last()}
```

## prints {"mode":"minify","mangle":{},"visit":{"types":["Program"],"at":[{"type":"Program","do":"replaceWith","args":[{"node":"body:0 declaration body:0 body:3 expression arguments:0"},{"node":"body:0 declaration body:0 body:2 body:2 expression arguments:0"}]}]},"compress":false}: visits

```
Program[0,145] !replaceWith
/Program
```
