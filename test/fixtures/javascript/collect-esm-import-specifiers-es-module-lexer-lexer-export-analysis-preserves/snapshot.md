## tokenizes: tokens

```
import[7,13] {[14,15] name[16,24] name[25,27] name[28,33] }[34,35] name[36,40] string[41,51|42,50]="./facade" ;[51,52] export[59,65] {[66,67] name[68,73] name[74,76] name[77,84] }[85,86] ;[86,87] end=92
```

## parses: tree

```
Program[0,92] sourceType="module"
  body[0]: ImportDeclaration[7,52]
    specifiers: ImportSpecifier[16,33]
      imported: Identifier[16,24] name="original"
      local: Identifier[28,33] name="local"
    source: Literal[41,51] value="./facade" raw="'./facade'"
  body[1]: ExportNamedDeclaration[59,87]
    specifiers: ExportSpecifier[68,84]
      local: Identifier[68,73] name="local"
      exported: Identifier[77,84] name="exposed"
```

## prints {"mode":"beautify"}: code

```
import { original as local } from "./facade";
export { local as exposed };
```

## prints {"mode":"minify"}: code

```
import{original as local}from"./facade";export{local as exposed};
```

## prints {"mode":"copy"}: code

```

      import { original as local } from './facade';
      export { local as exposed };
    
```
