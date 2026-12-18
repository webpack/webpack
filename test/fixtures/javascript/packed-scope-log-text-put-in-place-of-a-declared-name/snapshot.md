## tokenizes: tokens

```
const[0,5] {[6,7] name[8,13] }[14,15] =[16,17] name[18,19] ;[19,20] export[21,27] default[28,35] name[36,41] ;[41,42] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body[0]: VariableDeclaration[0,20] kind="const"
    declarations: VariableDeclarator[6,19]
      id: ObjectPattern[6,15]
        properties: Property[8,13] shorthand kind="init"
          key: Identifier[8,13] name="value"
          value: Identifier[8,13] name="value"
      init: Identifier[18,19] name="o"
  body[1]: ExportDefaultDeclaration[21,42]
    declaration: Identifier[36,41] name="value"
```

## prints {"mode":"beautify"}: code

```
const { value } = o;
export default value;
```

## prints {"mode":"minify"}: code

```
const{value}=o;export default value;
```

## prints {"mode":"copy"}: code

```
const { value } = o;
export default value;

```
