## tokenizes: tokens

```
import[0,6] {[7,8] name[9,10] }[11,12] name[13,17] string[18,26|19,25]="./m.js" ;[26,27] export[28,34] {[35,36] name[37,38] }[39,40] ;[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body[0]: ImportDeclaration[0,27]
    specifiers: ImportSpecifier[9,10]
      imported: Identifier[9,10] name="x"
      local: Identifier[9,10] name="x"
    source: Literal[18,26] value="./m.js" raw="'./m.js'"
  body[1]: ExportNamedDeclaration[28,41]
    specifiers: ExportSpecifier[37,38]
      local: Identifier[37,38] name="x"
      exported: Identifier[37,38] name="x"
```

## prints {"mode":"beautify"}: code

```
import { x } from "./m.js";
export { x };
```

## prints {"mode":"minify"}: code

```
import{x}from"./m.js";export{x};
```

## prints {"mode":"copy"}: code

```
import { x } from './m.js';
export { x };
```
