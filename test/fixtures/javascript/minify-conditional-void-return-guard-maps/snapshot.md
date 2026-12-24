## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,19] ,[19,20] name[21,24] ,[24,25] name[26,28] )[28,29] {[30,31] if[32,34] ([34,35] name[35,43] ([43,44] )[44,45] )[45,46] {[46,47] if[47,49] ([49,50] name[50,53] ([53,54] )[54,55] )[55,56] return[56,62] ;[62,63] }[63,64] else[64,68] if[69,71] ([71,72] name[72,74] ([74,75] )[75,76] )[76,77] return[77,83] ;[83,84] name[85,90] ([90,91] )[91,92] ;[92,93] }[94,95] end=96
```

## parses: tree

```
Program[0,96] sourceType="module"
  body: FunctionDeclaration[0,95]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,19] name="selector"
    params[1]: Identifier[21,24] name="yes"
    params[2]: Identifier[26,28] name="no"
    body: BlockStatement[30,95]
      body[0]: IfStatement[32,84]
        test: CallExpression[35,45]
          callee: Identifier[35,43] name="selector"
        consequent: BlockStatement[46,64]
          body: IfStatement[47,63]
            test: CallExpression[50,55]
              callee: Identifier[50,53] name="yes"
            consequent: ReturnStatement[56,63]
        alternate: IfStatement[69,84]
          test: CallExpression[72,76]
            callee: Identifier[72,74] name="no"
          consequent: ReturnStatement[77,84]
      body[1]: ExpressionStatement[85,93]
        expression: CallExpression[85,92]
          callee: Identifier[85,90] name="after"
```

## prints {"mode":"beautify"}: code

```
function f(selector, yes, no) {
  if (selector()) {
    if (yes()) return;
  } else if (no()) return;
  after();
}
```

## prints {"mode":"minify"}: code

```
function f(selector,yes,no){if(selector()){if(yes())return}else if(no())return;after()}
```

## prints {"mode":"minify","compress":{"inline":false},"mangle":false,"module":false,"ecma":2020}: code

```
function f(selector,yes,no){if(selector()?yes():no())return;after()}
```

## prints {"mode":"copy"}: code

```
function f(selector, yes, no) { if(selector()){if(yes())return;}else if(no())return; after(); }

```
