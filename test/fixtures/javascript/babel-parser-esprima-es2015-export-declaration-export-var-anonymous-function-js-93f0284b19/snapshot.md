## tokenizes: tokens

```
export[0,6] var[7,10] name[11,14] =[15,16] function[17,25] ([26,27] )[27,28] {[29,30] }[30,31] ;[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ExportNamedDeclaration[0,32]
    declaration: VariableDeclaration[7,32] kind="var"
      declarations: VariableDeclarator[11,31]
        id: Identifier[11,14] name="foo"
        init: FunctionExpression[17,31]
          body: BlockStatement[29,31]
```

## prints {"mode":"beautify"}: code

```
export var foo = function () {};
```

## prints {"mode":"minify"}: code

```
export var foo=function(){};
```

## prints {"mode":"copy"}: code

```
export var foo = function () {};

```
