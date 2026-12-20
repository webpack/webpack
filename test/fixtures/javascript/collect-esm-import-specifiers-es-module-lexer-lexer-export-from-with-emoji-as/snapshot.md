## tokenizes: tokens

```
export[9,15] {[16,17] string[18,24|19,23]="hm🤔" name[25,27] name[28,32] }[33,34] name[35,39] string[40,51|41,50]="./mod0.js" ;[51,52] export[61,67] {[68,69] string[70,88|71,87]=" 🚀rocket space " name[89,91] name[92,96] }[97,98] name[99,103] string[104,115|105,114]="./mod1.js" ;[115,116] end=116
```

## parses: tree

```
Program[0,116] sourceType="module"
  body[0]: ExportNamedDeclaration[9,52]
    specifiers: ExportSpecifier[18,32]
      local: Literal[18,24] value="hm🤔" raw="\"hm🤔\""
      exported: Identifier[28,32] name="foo0"
    source: Literal[40,51] value="./mod0.js" raw="'./mod0.js'"
  body[1]: ExportNamedDeclaration[61,116]
    specifiers: ExportSpecifier[70,96]
      local: Literal[70,88] value=" 🚀rocket space " raw="\" 🚀rocket space \""
      exported: Identifier[92,96] name="foo1"
    source: Literal[104,115] value="./mod1.js" raw="'./mod1.js'"
```

## prints {"mode":"beautify"}: code

```
export { "hm🤔" as foo0 } from "./mod0.js";
export { " 🚀rocket space " as foo1 } from "./mod1.js";
```

## prints {"mode":"minify"}: code

```
export{"hm🤔"as foo0}from"./mod0.js";export{" 🚀rocket space "as foo1}from"./mod1.js";
```

## prints {"mode":"copy"}: code

```

        export { "hm🤔" as foo0 } from './mod0.js';
        export { " 🚀rocket space " as foo1 } from './mod1.js';
```
