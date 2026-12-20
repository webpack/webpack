## tokenizes: tokens

```
export[0,6] default[7,14] ([15,16] function[16,24] name[25,28] ([28,29] )[29,30] {[31,32] }[32,33] )[33,34] ([34,35] )[35,36] ;[36,37] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: ExportDefaultDeclaration[0,37]
    declaration: CallExpression[15,36]
      callee: FunctionExpression[16,33]
        id: Identifier[25,28] name="foo"
        body: BlockStatement[31,33]
```

## prints {"mode":"beautify"}: code

```
export default (function foo() {}());
```

## prints {"mode":"minify"}: code

```
export default(function foo(){}());
```

## prints {"mode":"copy"}: code

```
export default (function foo() {})();

```
