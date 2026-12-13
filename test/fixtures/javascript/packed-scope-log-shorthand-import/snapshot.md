## tokenizes: tokens

```
import[0,6] {[7,8] name[9,10] }[11,12] name[13,17] string[18,23|19,22]="./a" ;[23,24] export[25,31] const[32,37] name[38,39] =[40,41] {[42,43] name[44,45] }[46,47] ;[47,48] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body[0]: ImportDeclaration[0,24]
    specifiers: ImportSpecifier[9,10]
      imported: Identifier[9,10] name="a"
      local: Identifier[9,10] name="a"
    source: Literal[18,23] value="./a" raw="\"./a\""
  body[1]: ExportNamedDeclaration[25,48]
    declaration: VariableDeclaration[32,48] kind="const"
      declarations: VariableDeclarator[38,47]
        id: Identifier[38,39] name="o"
        init: ObjectExpression[42,47]
          properties: Property[44,45] shorthand kind="init"
            key: Identifier[44,45] name="a"
            value: Identifier[44,45] name="a"
```

## prints {"mode":"beautify"}: code

```
import { a } from "./a";
export const o = { a: a };
```

## prints {"mode":"minify"}: code

```
import{a}from"./a";export const o={a:a};
```

## prints {"mode":"copy"}: code

```
import { a } from "./a";
export const o = { a };

```
