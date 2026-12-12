## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] name[10,15] ([16,17] [[17,18] ([18,19] name[19,22] )[22,23] ][23,24] )[24,25] ;[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: VariableDeclaration[0,26] kind="var"
    declarations: VariableDeclarator[4,25]
      id: Identifier[4,7] name="foo"
      init: CallExpression[10,25]
        callee: Identifier[10,15] name="async"
        arguments: ArrayExpression[17,24]
          elements: Identifier[19,22] name="foo"
```

## prints {"mode":"beautify"}: code

```
var foo = async([foo]);
```

## prints {"mode":"minify"}: code

```
var foo=async([foo]);
```

## prints {"mode":"copy"}: code

```
var foo = async ([(foo)]);

```
