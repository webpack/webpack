## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] ([10,11] {[12,13] name[14,19] ,[19,20] ...[21,24] name[24,29] }[30,31] )[32,33] =>[34,36] {[37,38] }[42,43] ;[43,44] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: VariableDeclaration[0,44] kind="var"
    declarations: VariableDeclarator[4,43]
      id: Identifier[4,7] name="foo"
      init: ArrowFunctionExpression[10,43]
        params: ObjectPattern[12,31]
          properties[0]: Property[14,19] shorthand kind="init"
            key: Identifier[14,19] name="title"
            value: Identifier[14,19] name="title"
          properties[1]: RestElement[21,29]
            argument: Identifier[24,29] name="other"
        body: BlockStatement[37,43]
```

## prints {"mode":"beautify"}: code

```
var foo = ({ title, ...other }) => {};
```

## prints {"mode":"minify"}: code

```
var foo=({title,...other})=>{};
```

## prints {"mode":"copy"}: code

```
var foo = ( { title, ...other } ) => {
  
};

```
