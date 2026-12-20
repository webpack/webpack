## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] {[10,11] name[12,15] :[15,16] num[17,18] }[19,20] ;[20,21] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: VariableDeclaration[0,21] kind="const"
    declarations: VariableDeclarator[6,20]
      id: Identifier[6,7] name="a"
      init: ObjectExpression[10,20]
        properties: Property[12,18] kind="init"
          key: Identifier[12,15] name="foo"
          value: Literal[17,18] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
const a = { foo: 1 };
```

## prints {"mode":"minify"}: code

```
const a={foo:1};
```

## prints {"mode":"copy"}: code

```
const a = { foo: 1 };

```
