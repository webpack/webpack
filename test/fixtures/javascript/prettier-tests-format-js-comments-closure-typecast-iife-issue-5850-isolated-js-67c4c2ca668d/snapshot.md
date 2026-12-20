## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] comment[10,29|12,27|10,12]/* ([30,31] ([31,32] name[32,33] )[33,34] =>[35,37] {[38,39] }[39,40] )[40,41] ([41,42] )[42,43] ;[43,44] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: VariableDeclaration[0,44] kind="const"
    declarations: VariableDeclarator[6,43]
      id: Identifier[6,7] name="a"
      init: CallExpression[30,43]
        callee: ArrowFunctionExpression[31,40]
          params: Identifier[32,33] name="b"
          body: BlockStatement[38,40]
```

## prints {"mode":"beautify"}: code

```
const a = ((b) => {})();
```

## prints {"mode":"minify"}: code

```
const a=(b=>{})();
```

## prints {"mode":"copy"}: code

```
const a = /** @param {*} b */
((b) => {})();

```
