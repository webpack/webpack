## tokenizes: tokens

```
import[7,13] *[14,15] name[16,18] name[19,21] name[22,26] string[27,37|28,36]="external" ;[37,38] export[45,51] default[52,59] name[60,62] ;[62,63] end=68
```

## parses: tree

```
Program[0,68] sourceType="module"
  body[0]: ImportDeclaration[7,38]
    specifiers: ImportNamespaceSpecifier[14,21]
      local: Identifier[19,21] name="ns"
    source: Literal[27,37] value="external" raw="'external'"
  body[1]: ExportDefaultDeclaration[45,63]
    declaration: Identifier[60,62] name="ns"
```

## prints {"mode":"beautify"}: code

```
import * as ns from "external";
export default ns;
```

## prints {"mode":"minify"}: code

```
import*as ns from"external";export default ns;
```

## prints {"mode":"copy"}: code

```

      import * as ns from 'external';
      export default ns;
    
```
