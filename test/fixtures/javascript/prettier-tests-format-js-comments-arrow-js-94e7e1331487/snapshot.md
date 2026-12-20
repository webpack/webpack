## tokenizes: tokens

```
const[0,5] name[6,8] =[9,10] ([11,12] comment[12,27|14,25|12,14]/* )[27,28] =>[29,31] name[32,43] ([43,44] )[44,45] ;[45,46] const[48,53] name[54,57] =[58,59] ([60,61] comment[61,76|63,74|61,63]/* )[76,77] =>[78,80] name[81,92] ([92,93] name[93,101] )[101,102] ;[102,103] end=104
```

## parses: tree

```
Program[0,104] sourceType="module"
  body[0]: VariableDeclaration[0,46] kind="const"
    declarations: VariableDeclarator[6,45]
      id: Identifier[6,8] name="fn"
      init: ArrowFunctionExpression[11,45] expression
        body: CallExpression[32,45]
          callee: Identifier[32,43] name="doSomething"
  body[1]: VariableDeclaration[48,103] kind="const"
    declarations: VariableDeclarator[54,102]
      id: Identifier[54,57] name="fn2"
      init: ArrowFunctionExpression[60,102] expression
        body: CallExpression[81,102]
          callee: Identifier[81,92] name="doSomething"
          arguments: Identifier[93,101] name="anything"
```

## prints {"mode":"beautify"}: code

```
const fn = () => doSomething();

const fn2 = () => doSomething(anything);
```

## prints {"mode":"minify"}: code

```
const fn=()=>doSomething();const fn2=()=>doSomething(anything);
```

## prints {"mode":"copy"}: code

```
const fn = (/*event, data*/) => doSomething();

const fn2 = (/*event, data*/) => doSomething(anything);

```
