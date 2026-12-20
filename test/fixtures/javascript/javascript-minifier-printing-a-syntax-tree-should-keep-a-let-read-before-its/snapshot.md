## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] try[14,17] {[18,19] name[20,21] ([21,22] ([22,23] )[23,24] =>[25,27] name[28,33] )[33,34] }[35,36] catch[37,42] ([43,44] name[44,45] )[45,46] {[47,48] }[48,49] name[50,53] name[54,59] =[60,61] num[62,63] ;[63,64] return[65,71] name[72,77] }[78,79] name[80,82] ([82,83] name[83,84] ([84,85] )[85,86] )[86,87] end=87
```

## parses: tree

```
Program[0,87] sourceType="module"
  body[0]: FunctionDeclaration[0,79]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,79]
      body[0]: TryStatement[14,49]
        block: BlockStatement[18,36]
          body: ExpressionStatement[20,34]
            expression: CallExpression[20,34]
              callee: Identifier[20,21] name="g"
              arguments: ArrowFunctionExpression[22,33] expression
                body: Identifier[28,33] name="later"
        handler: CatchClause[37,49]
          param: Identifier[44,45] name="e"
          body: BlockStatement[47,49]
      body[1]: VariableDeclaration[50,64] kind="let"
        declarations: VariableDeclarator[54,63]
          id: Identifier[54,59] name="later"
          init: Literal[62,63] value=1 raw="1"
      body[2]: ReturnStatement[65,77]
        argument: Identifier[72,77] name="later"
  body[1]: ExpressionStatement[80,87]
    expression: CallExpression[80,87]
      callee: Identifier[80,82] name="it"
      arguments: CallExpression[83,86]
        callee: Identifier[83,84] name="f"
```

## prints {"mode":"beautify"}: code

```
function f() {
  try {
    g(() => later);
  } catch (e) {}
  let later = 1;
  return later;
}
it(f());
```

## prints {"mode":"minify"}: code

```
function f(){try{g(()=>later)}catch(e){}let later=1;return later}it(f());
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
function f(){try{g(()=>t)}catch(t){}let t=1;return 1}it(f());
```

## prints {"mode":"copy"}: code

```
function f(){ try { g(() => later) } catch (e) {} let later = 1; return later } it(f())
```
