## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] {[12,13] name[16,19] :[19,20] name[21,26] .[26,27] name[27,30] ?[31,32] name[33,38] .[38,39] name[39,42] :[43,44] name[45,49] ,[49,50] name[53,56] :[56,57] name[58,63] .[63,64] name[64,67] }[68,69] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body: VariableDeclaration[0,69] kind="const"
    declarations: VariableDeclarator[6,69]
      id: Identifier[6,9] name="foo"
      init: ObjectExpression[12,69]
        properties[0]: Property[16,49] kind="init"
          key: Identifier[16,19] name="bar"
          value: ConditionalExpression[21,49]
            test: MemberExpression[21,30]
              object: Identifier[21,26] name="props"
              property: Identifier[27,30] name="bar"
            consequent: MemberExpression[33,42]
              object: Identifier[33,38] name="props"
              property: Identifier[39,42] name="bar"
            alternate: Identifier[45,49] name="noop"
        properties[1]: Property[53,67] kind="init"
          key: Identifier[53,56] name="baz"
          value: MemberExpression[58,67]
            object: Identifier[58,63] name="props"
            property: Identifier[64,67] name="baz"
```

## prints {"mode":"beautify"}: code

```
const foo = {
  bar: props.bar ? props.bar : noop,
  baz: props.baz,
};
```

## prints {"mode":"minify"}: code

```
const foo={bar:props.bar?props.bar:noop,baz:props.baz};
```

## prints {"mode":"copy"}: code

```
const foo = {
  bar: props.bar ? props.bar : noop,
  baz: props.baz
}

```
