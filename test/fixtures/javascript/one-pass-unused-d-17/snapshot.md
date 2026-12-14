## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] if[17,19] ([20,21] name[21,22] )[22,23] return[24,30] ([31,32] ([32,33] )[33,34] =>[35,37] {[38,39] }[39,40] )[40,41] ([41,42] name[42,43] ([43,44] )[44,45] )[45,46] ;[46,47] return[49,55] ([56,57] ([57,58] )[58,59] =>[60,62] {[63,64] }[64,65] )[65,66] ([66,67] name[67,68] ([68,69] )[69,70] )[70,71] ;[71,72] }[73,74] function[75,83] name[84,85] ([85,86] )[86,87] {[88,89] return[91,97] ([98,99] ([99,100] )[100,101] =>[102,104] {[105,106] }[106,107] )[107,108] ([108,109] name[109,110] ([110,111] )[111,112] )[112,113] ;[113,114] }[115,116] end=117
```

## parses: tree

```
Program[0,117] sourceType="module"
  body[0]: FunctionDeclaration[0,74]
    id: Identifier[9,10] name="g"
    params: Identifier[11,12] name="c"
    body: BlockStatement[14,74]
      body[0]: IfStatement[17,47]
        test: Identifier[21,22] name="c"
        consequent: ReturnStatement[24,47]
          argument: CallExpression[31,46]
            callee: ArrowFunctionExpression[32,40]
              body: BlockStatement[38,40]
            arguments: CallExpression[42,45]
              callee: Identifier[42,43] name="a"
      body[1]: ReturnStatement[49,72]
        argument: CallExpression[56,71]
          callee: ArrowFunctionExpression[57,65]
            body: BlockStatement[63,65]
          arguments: CallExpression[67,70]
            callee: Identifier[67,68] name="b"
  body[1]: FunctionDeclaration[75,116]
    id: Identifier[84,85] name="k"
    body: BlockStatement[88,116]
      body: ReturnStatement[91,114]
        argument: CallExpression[98,113]
          callee: ArrowFunctionExpression[99,107]
            body: BlockStatement[105,107]
          arguments: CallExpression[109,112]
            callee: Identifier[109,110] name="a"
```

## prints {"mode":"beautify"}: code

```
function g(c) {
  if (c) return (() => {})(a());
  return (() => {})(b());
}
function k() {
  return (() => {})(a());
}
```

## prints {"mode":"minify"}: code

```
function g(c){if(c)return(()=>{})(a());return(()=>{})(b())}function k(){return(()=>{})(a())}
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
function g(c){return c?(()=>{})(a()):(()=>{})(b())}function k(){a()}
```

## prints {"mode":"copy"}: code

```
function g(c) {
	if (c) return (() => {})(a());
	return (() => {})(b());
}
function k() {
	return (() => {})(a());
}

```
