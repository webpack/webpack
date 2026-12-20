## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] if[16,18] ([19,20] name[20,21] )[21,22] return[23,29] ;[29,30] if[32,34] ([35,36] void[36,40] name[41,42] ([42,43] )[43,44] )[44,45] {[46,47] name[50,51] ([51,52] )[52,53] ;[53,54] }[56,57] }[58,59] function[60,68] name[69,70] ([70,71] )[71,72] {[73,74] if[76,78] ([79,80] name[80,81] )[81,82] return[83,89] ;[89,90] if[92,94] ([95,96] void[96,100] function[101,109] ([110,111] )[111,112] {[113,114] name[115,116] ;[116,117] }[118,119] ([119,120] )[120,121] )[121,122] {[123,124] name[127,128] ([128,129] )[129,130] ;[130,131] }[133,134] }[135,136] end=137
```

## parses: tree

```
Program[0,137] sourceType="module"
  body[0]: FunctionDeclaration[0,59]
    id: Identifier[9,10] name="a"
    body: BlockStatement[13,59]
      body[0]: IfStatement[16,30]
        test: Identifier[20,21] name="c"
        consequent: ReturnStatement[23,30]
      body[1]: IfStatement[32,57]
        test: UnaryExpression[36,44] prefix operator="void"
          argument: CallExpression[41,44]
            callee: Identifier[41,42] name="g"
        consequent: BlockStatement[46,57]
          body: ExpressionStatement[50,54]
            expression: CallExpression[50,53]
              callee: Identifier[50,51] name="h"
  body[1]: FunctionDeclaration[60,136]
    id: Identifier[69,70] name="b"
    body: BlockStatement[73,136]
      body[0]: IfStatement[76,90]
        test: Identifier[80,81] name="c"
        consequent: ReturnStatement[83,90]
      body[1]: IfStatement[92,134]
        test: UnaryExpression[96,121] prefix operator="void"
          argument: CallExpression[101,121]
            callee: FunctionExpression[101,119]
              body: BlockStatement[113,119]
                body: ExpressionStatement[115,117]
                  expression: Identifier[115,116] name="c"
        consequent: BlockStatement[123,134]
          body: ExpressionStatement[127,131]
            expression: CallExpression[127,130]
              callee: Identifier[127,128] name="h"
```

## prints {"mode":"beautify"}: code

```
function a() {
  if (c) return;
  if (void g()) {
    h();
  }
}
function b() {
  if (c) return;
  if (
    void function () {
      c;
    }()
  ) {
    h();
  }
}
```

## prints {"mode":"minify"}: code

```
function a(){if(c)return;if(void g()){h()}}function b(){if(c)return;if(void function(){c}()){h()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function a(){if(!c)g()}function b(){if(!c)(function(){c}())}
```

## prints {"mode":"copy"}: code

```
function a() {
	if (c) return;
	if (void g()) {
		h();
	}
}
function b() {
	if (c) return;
	if (void function () { c; }()) {
		h();
	}
}

```
