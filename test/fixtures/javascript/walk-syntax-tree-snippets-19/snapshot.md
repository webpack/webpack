## tokenizes: tokens

```
const[0,5] {[6,7] name[8,10] ,[10,11] name[12,14] :[14,15] {[16,17] name[18,20] }[21,22] ,[22,23] [[24,25] name[25,26] ][26,27] :[27,28] name[29,31] ,[31,32] ...[33,36] name[36,38] }[39,40] =[41,42] name[43,45] ([45,46] )[46,47] ;[47,48] const[49,54] [[55,56] name[56,58] ,[58,59] [[60,61] name[61,63] ][63,64] ,[64,65] {[66,67] name[68,70] }[71,72] ][72,73] =[74,75] name[76,83] ([83,84] string[84,87|85,86]="x" )[87,88] ;[88,89] end=89
```

## parses: tree

```
Program[0,89] sourceType="module"
  body[0]: VariableDeclaration[0,48] kind="const"
    declarations: VariableDeclarator[6,47]
      id: ObjectPattern[6,40]
        properties[0]: Property[8,10] shorthand kind="init"
          key: Identifier[8,10] name="o1"
          value: Identifier[8,10] name="o1"
        properties[1]: Property[12,22] kind="init"
          key: Identifier[12,14] name="o2"
          value: ObjectPattern[16,22]
            properties: Property[18,20] shorthand kind="init"
              key: Identifier[18,20] name="o3"
              value: Identifier[18,20] name="o3"
        properties[2]: Property[24,31] computed kind="init"
          key: Identifier[25,26] name="k"
          value: Identifier[29,31] name="o4"
        properties[3]: RestElement[33,38]
          argument: Identifier[36,38] name="o5"
      init: CallExpression[43,47]
        callee: Identifier[43,45] name="fn"
  body[1]: VariableDeclaration[49,89] kind="const"
    declarations: VariableDeclarator[55,88]
      id: ArrayPattern[55,73]
        elements[0]: Identifier[56,58] name="l1"
        elements[1]: ArrayPattern[60,64]
          elements: Identifier[61,63] name="l2"
        elements[2]: ObjectPattern[66,72]
          properties: Property[68,70] shorthand kind="init"
            key: Identifier[68,70] name="l3"
            value: Identifier[68,70] name="l3"
      init: CallExpression[76,88]
        callee: Identifier[76,83] name="require"
        arguments: Literal[84,87] value="x" raw="'x'"
```

## prints {"mode":"beautify"}: code

```
const { o1, o2: { o3 }, [k]: o4, ...o5 } = fn();
const [l1, [l2], { l3 }] = require("x");
```

## prints {"mode":"minify"}: code

```
const{o1,o2:{o3},[k]:o4,...o5}=fn();const[l1,[l2],{l3}]=require("x");
```

## prints {"mode":"copy"}: code

```
const { o1, o2: { o3 }, [k]: o4, ...o5 } = fn(); const [l1, [l2], { l3 }] = require('x');
```
