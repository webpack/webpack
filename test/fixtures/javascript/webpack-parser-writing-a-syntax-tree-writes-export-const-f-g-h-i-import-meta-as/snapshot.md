## tokenizes: tokens

```
export[0,6] const[7,12] {[13,14] name[15,16] ,[16,17] name[18,19] :[19,20] [[21,22] name[22,23] ][23,24] }[25,26] =[27,28] name[29,30] ;[30,31] import[32,38] .[38,39] name[39,43] ;[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body[0]: ExportNamedDeclaration[0,31]
    declaration: VariableDeclaration[7,31] kind="const"
      declarations: VariableDeclarator[13,30]
        id: ObjectPattern[13,26]
          properties[0]: Property[15,16] shorthand kind="init"
            key: Identifier[15,16] name="f"
            value: Identifier[15,16] name="f"
          properties[1]: Property[18,24] kind="init"
            key: Identifier[18,19] name="g"
            value: ArrayPattern[21,24]
              elements: Identifier[22,23] name="h"
        init: Identifier[29,30] name="i"
  body[1]: ExpressionStatement[32,44]
    expression: MetaProperty[32,43]
      meta: Identifier[32,38] name="import"
      property: Identifier[39,43] name="meta"
```

## prints {"mode":"beautify"}: code

```
export const { f, g: [h] } = i;
import.meta;
```

## prints {"mode":"minify"}: code

```
export const{f,g:[h]}=i;import.meta;
```

## prints {"mode":"copy"}: code

```
export const { f, g: [h] } = i; import.meta;
```
