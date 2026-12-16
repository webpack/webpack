## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] function[8,16] ([17,18] )[18,19] {[20,21] }[21,22] ,[22,23] name[24,25] =[26,27] class[28,33] {[34,35] }[35,36] ,[36,37] name[38,39] =[40,41] ([42,43] )[43,44] =>[45,47] {[48,49] }[49,50] ;[50,51] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body: VariableDeclaration[0,51] kind="var"
    declarations[0]: VariableDeclarator[4,22]
      id: Identifier[4,5] name="a"
      init: FunctionExpression[8,22]
        body: BlockStatement[20,22]
    declarations[1]: VariableDeclarator[24,36]
      id: Identifier[24,25] name="b"
      init: ClassExpression[28,36]
        body: ClassBody[34,36]
    declarations[2]: VariableDeclarator[38,50]
      id: Identifier[38,39] name="c"
      init: ArrowFunctionExpression[42,50]
        body: BlockStatement[48,50]
```

## prints {"mode":"beautify"}: code

```
var a = function () {}, b = class {}, c = () => {};
```

## prints {"mode":"minify"}: code

```
var a=function(){},b=class{},c=()=>{};
```

## prints {"mode":"copy"}: code

```
var a = function () {}, b = class {}, c = () => {};
```
