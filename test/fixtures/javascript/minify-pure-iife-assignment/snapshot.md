## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] comment[8,23|10,21|8,10]/* ([24,25] ([25,26] )[26,27] =>[28,30] {[31,32] name[33,36] ([36,37] )[37,38] }[39,40] )[40,41] ([41,42] )[42,43] ;[43,44] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: VariableDeclaration[0,44] kind="var"
    declarations: VariableDeclarator[4,43]
      id: Identifier[4,5] name="x"
      init: CallExpression[24,43]
        callee: ArrowFunctionExpression[25,40]
          body: BlockStatement[31,40]
            body: ExpressionStatement[33,38]
              expression: CallExpression[33,38]
                callee: Identifier[33,36] name="foo"
```

## prints {"mode":"beautify"}: code

```
var x =
  (
    () => {
      foo();
    }
  )();
```

## prints {"mode":"minify"}: code

```
var x=(()=>{foo()})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var x=void 0;
```

## prints {"mode":"copy"}: code

```
var x = /* @__PURE__ */ (() => { foo() })();

```
