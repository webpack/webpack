## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] while[16,21] ([22,23] name[23,24] ([24,25] )[25,26] )[26,27] [[28,29] ][29,30] ;[30,31] }[32,33] function[34,42] name[43,44] ([44,45] )[45,46] {[47,48] for[50,53] ([54,55] name[55,56] in[57,59] name[60,61] )[61,62] ([63,64] {[64,65] }[65,66] )[66,67] ;[67,68] }[69,70] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body[0]: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,33]
      body: WhileStatement[16,31]
        test: CallExpression[23,26]
          callee: Identifier[23,24] name="a"
        body: ExpressionStatement[28,31]
          expression: ArrayExpression[28,30]
  body[1]: FunctionDeclaration[34,70]
    id: Identifier[43,44] name="g"
    body: BlockStatement[47,70]
      body: ForInStatement[50,68]
        left: Identifier[55,56] name="x"
        right: Identifier[60,61] name="a"
        body: ExpressionStatement[63,68]
          expression: ObjectExpression[64,66]
```

## prints {"mode":"beautify"}: code

```
function f() {
  while (a()) [];
}
function g() {
  for (x in a) ({});
}
```

## prints {"mode":"minify"}: code

```
function f(){while(a())[]}function g(){for(x in a)({})}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function f(){for(;a(););}function g(){for(x in a);}
```

## prints {"mode":"copy"}: code

```
function f() {
	while (a()) [];
}
function g() {
	for (x in a) ({});
}

```
