## tokenizes: tokens

```
const[0,5] {[6,7] name[8,13] ,[13,14] name[15,20] }[21,22] =[23,24] name[25,26] ;[26,27] export[28,34] default[35,42] name[43,48] +/-[49,50] name[51,56] ;[56,57] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body[0]: VariableDeclaration[0,27] kind="const"
    declarations: VariableDeclarator[6,26]
      id: ObjectPattern[6,22]
        properties[0]: Property[8,13] shorthand kind="init"
          key: Identifier[8,13] name="value"
          value: Identifier[8,13] name="value"
        properties[1]: Property[15,20] shorthand kind="init"
          key: Identifier[15,20] name="other"
          value: Identifier[15,20] name="other"
      init: Identifier[25,26] name="o"
  body[1]: ExportDefaultDeclaration[28,57]
    declaration: BinaryExpression[43,56] operator="+"
      left: Identifier[43,48] name="value"
      right: Identifier[51,56] name="other"
```

## prints {"mode":"beautify"}: code

```
const { value, other } = o;
export default value + other;
```

## prints {"mode":"minify"}: code

```
const{value,other}=o;export default value+other;
```

## prints {"mode":"copy"}: code

```
const { value, other } = o;
export default value + other;

```
