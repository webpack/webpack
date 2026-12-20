## tokenizes: tokens

```
name[0,7] .[7,8] name[8,9] =[10,11] name[12,21] ;[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: AssignmentExpression[0,21] operator="="
      left: MemberExpression[0,9]
        object: Identifier[0,7] name="exports"
        property: Identifier[8,9] name="x"
      right: Identifier[12,21] name="undefined"
```

## prints {"mode":"beautify"}: code

```
exports.x = undefined;
```

## prints {"mode":"minify"}: code

```
exports.x=undefined;
```

## prints {"mode":"minify","compress":false,"mangle":false,"wrap":"lib","enclose":"window,undefined:window"}: code

```
(function(window,undefined){(function(exports){exports.x=undefined})(typeof lib=="undefined"?lib={}:lib)})(window);
```
