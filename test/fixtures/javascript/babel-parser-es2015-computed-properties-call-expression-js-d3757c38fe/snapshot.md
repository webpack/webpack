## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] {[10,11] [[14,15] name[15,18] ([18,19] )[19,20] ][20,21] :[21,22] string[23,25|24,24]="" }[26,27] ;[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: VariableDeclaration[0,28] kind="var"
    declarations: VariableDeclarator[4,27]
      id: Identifier[4,7] name="foo"
      init: ObjectExpression[10,27]
        properties: Property[14,25] computed kind="init"
          key: CallExpression[15,20]
            callee: Identifier[15,18] name="bar"
          value: Literal[23,25] raw="\"\""
```

## prints {"mode":"beautify"}: code

```
var foo = {
  [bar()]: "",
};
```

## prints {"mode":"minify"}: code

```
var foo={[bar()]:""};
```

## prints {"mode":"copy"}: code

```
var foo = {
  [bar()]: ""
};

```
