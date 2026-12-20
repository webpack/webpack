## tokenizes: tokens

```
export[0,6] default[7,14] ([15,16] function[16,24] ([24,25] )[25,26] {[27,28] }[28,29] )[29,30] .[30,31] name[31,39] ([39,40] )[40,41] ;[41,42] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: ExportDefaultDeclaration[0,42]
    declaration: CallExpression[15,41]
      callee: MemberExpression[15,39]
        object: FunctionExpression[16,29]
          body: BlockStatement[27,29]
        property: Identifier[31,39] name="toString"
```

## prints {"mode":"beautify"}: code

```
export default (function () {}).toString();
```

## prints {"mode":"minify"}: code

```
export default(function(){}).toString();
```

## prints {"mode":"copy"}: code

```
export default (function() {}).toString();

```
