## tokenizes: tokens

```
const[0,5] name[6,11] =[12,13] num[14,15] ;[15,16] export[17,23] const[24,29] name[30,31] =[32,33] {[34,35] name[36,41] }[42,43] ;[43,44] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="const"
    declarations: VariableDeclarator[6,15]
      id: Identifier[6,11] name="value"
      init: Literal[14,15] value=1 raw="1"
  body[1]: ExportNamedDeclaration[17,44]
    declaration: VariableDeclaration[24,44] kind="const"
      declarations: VariableDeclarator[30,43]
        id: Identifier[30,31] name="o"
        init: ObjectExpression[34,43]
          properties: Property[36,41] shorthand kind="init"
            key: Identifier[36,41] name="value"
            value: Identifier[36,41] name="value"
```

## prints {"mode":"beautify"}: code

```
const value = 1;
export const o = { value: value };
```

## prints {"mode":"minify"}: code

```
const value=1;export const o={value:value};
```

## prints {"mode":"copy"}: code

```
const value = 1;
export const o = { value };

```
