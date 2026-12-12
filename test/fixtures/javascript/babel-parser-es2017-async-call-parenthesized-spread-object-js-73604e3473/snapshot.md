## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] name[10,15] ([16,17] {[17,18] ...[18,21] ([21,22] name[22,25] )[25,26] }[26,27] )[27,28] ;[28,29] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: VariableDeclaration[0,29] kind="var"
    declarations: VariableDeclarator[4,28]
      id: Identifier[4,7] name="foo"
      init: CallExpression[10,28]
        callee: Identifier[10,15] name="async"
        arguments: ObjectExpression[17,27]
          properties: SpreadElement[18,26]
            argument: Identifier[22,25] name="foo"
```

## prints {"mode":"beautify"}: code

```
var foo = async({ ...foo });
```

## prints {"mode":"minify"}: code

```
var foo=async({...foo});
```

## prints {"mode":"copy"}: code

```
var foo = async ({...(foo)});

```
