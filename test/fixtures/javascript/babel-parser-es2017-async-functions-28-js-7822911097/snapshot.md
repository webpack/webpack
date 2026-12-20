## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] ([12,13] {[13,14] name[15,20] :[20,21] name[22,25] }[26,27] )[27,28] =>[29,31] {[32,33] }[33,34] ;[34,35] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: VariableDeclaration[0,35] kind="const"
    declarations: VariableDeclarator[6,34]
      id: Identifier[6,9] name="foo"
      init: ArrowFunctionExpression[12,34]
        params: ObjectPattern[13,27]
          properties: Property[15,25] kind="init"
            key: Identifier[15,20] name="async"
            value: Identifier[22,25] name="bar"
        body: BlockStatement[32,34]
```

## prints {"mode":"beautify"}: code

```
const foo = ({ async: bar }) => {};
```

## prints {"mode":"minify"}: code

```
const foo=({async:bar})=>{};
```

## prints {"mode":"copy"}: code

```
const foo = ({ async: bar }) => {};

```
