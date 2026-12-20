## tokenizes: tokens

```
export[0,6] default[7,14] ([15,16] true[16,20] ?[21,22] function[23,31] ([32,33] )[33,34] {[35,36] }[36,37] :[38,39] null[40,44] )[44,45] ;[45,46] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: ExportDefaultDeclaration[0,46]
    declaration: ConditionalExpression[16,44]
      test: Literal[16,20] value=true raw="true"
      consequent: FunctionExpression[23,37]
        body: BlockStatement[35,37]
      alternate: Literal[40,44] raw="null"
```

## prints {"mode":"beautify"}: code

```
export default true ? function () {} : null;
```

## prints {"mode":"minify"}: code

```
export default true?function(){}:null;
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false,"module":true}: code

```
export default(function(){});
```

## prints {"mode":"copy"}: code

```
export default (true ? function () {} : null);

```
