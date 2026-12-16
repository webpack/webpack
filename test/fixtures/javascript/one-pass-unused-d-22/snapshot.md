## tokenizes: tokens

```
export[0,6] default[7,14] ([15,16] num[16,17] ?[18,19] ([20,21] function[21,29] ([30,31] )[31,32] {[33,34] }[34,35] )[35,36] .[36,37] name[37,38] :[39,40] null[41,45] )[45,46] ;[46,47] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: ExportDefaultDeclaration[0,47]
    declaration: ConditionalExpression[16,45]
      test: Literal[16,17] value=1 raw="1"
      consequent: MemberExpression[20,38]
        object: FunctionExpression[21,35]
          body: BlockStatement[33,35]
        property: Identifier[37,38] name="x"
      alternate: Literal[41,45] raw="null"
```

## prints {"mode":"beautify"}: code

```
export default 1 ? function () {}.x : null;
```

## prints {"mode":"minify"}: code

```
export default 1?function(){}.x:null;
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false,"module":true}: code

```
export default 1?function(){}.x:null;
```

## prints {"mode":"copy"}: code

```
export default (1 ? (function () {}).x : null);

```
