## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] name[10,15] ([16,17] ([17,18] name[18,21] )[21,22] )[22,23] ;[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: VariableDeclaration[0,24] kind="var"
    declarations: VariableDeclarator[4,23]
      id: Identifier[4,7] name="foo"
      init: CallExpression[10,23]
        callee: Identifier[10,15] name="async"
        arguments: Identifier[18,21] name="foo"
```

## prints {"mode":"beautify"}: code

```
var foo = async(foo);
```

## prints {"mode":"minify"}: code

```
var foo=async(foo);
```

## prints {"mode":"copy"}: code

```
var foo = async ((foo));

```
