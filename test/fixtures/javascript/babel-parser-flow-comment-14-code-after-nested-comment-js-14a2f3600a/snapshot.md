## tokenizes: tokens

```
name[0,3] name[4,8] comment[9,31|11,29|9,11]/* ;[31,32] const[34,39] name[40,41] =[42,43] ([44,45] name[45,49] comment[49,87|51,85|49,51]/* )[87,88] =>[89,91] {[92,93] }[93,94] ;[94,95] end=96
```

## parses: tree

```
Program[0,96] sourceType="module"
  body[0]: VariableDeclaration[0,32] kind="let"
    declarations: VariableDeclarator[4,8]
      id: Identifier[4,8] name="data"
  body[1]: VariableDeclaration[34,95] kind="const"
    declarations: VariableDeclarator[40,94]
      id: Identifier[40,41] name="c"
      init: ArrowFunctionExpression[44,94]
        params: Identifier[45,49] name="data"
        body: BlockStatement[92,94]
```

## prints {"mode":"beautify"}: code

```
let data;

const c = (data) => {};
```

## prints {"mode":"minify"}: code

```
let data;const c=data=>{};
```

## prints {"mode":"copy"}: code

```
let data /*: /* comment *-/T */;

const c = (data/*: /* this is an object *-/ Object */) => {};

```
