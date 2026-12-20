## tokenizes: tokens

```
export[0,6] default[7,14] {[15,16] name[17,20] :[20,21] num[22,23] }[24,25] ;[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExportDefaultDeclaration[0,26]
    declaration: ObjectExpression[15,25]
      properties: Property[17,23] kind="init"
        key: Identifier[17,20] name="foo"
        value: Literal[22,23] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
export default { foo: 1 };
```

## prints {"mode":"minify"}: code

```
export default{foo:1};
```

## prints {"mode":"copy"}: code

```
export default { foo: 1 };

```
