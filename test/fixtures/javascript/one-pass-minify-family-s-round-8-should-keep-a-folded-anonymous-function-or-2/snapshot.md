## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] function[6,14] ([14,15] )[15,16] {[16,17] }[17,18] ;[18,19] export[19,25] default[26,33] name[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body[0]: VariableDeclaration[0,19] kind="var"
    declarations: VariableDeclarator[4,18]
      id: Identifier[4,5] name="r"
      init: FunctionExpression[6,18]
        body: BlockStatement[16,18]
  body[1]: ExportDefaultDeclaration[19,35]
    declaration: Identifier[34,35] name="r"
```

## prints {"mode":"beautify"}: code

```
var r = function () {};
export default r;
```

## prints {"mode":"minify"}: code

```
var r=function(){};export default r;
```

## prints {"mode":"copy"}: code

```
var r=function(){};export default r
```

## prints {"mode":"minify","compress":{"keepFnames":true,"keepClassnames":true},"mangle":false,"module":true}: code

```
var r=function(){};export default r;
```
