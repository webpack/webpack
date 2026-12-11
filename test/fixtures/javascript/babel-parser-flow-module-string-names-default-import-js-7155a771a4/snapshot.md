## tokenizes: tokens

```
import[0,6] {[7,8] string[8,17|9,16]="default" name[18,20] name[21,30] }[30,31] name[32,36] string[37,48|38,47]="Confucius" ;[48,49] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: ImportDeclaration[0,49]
    specifiers: ImportSpecifier[8,30]
      imported: Literal[8,17] value="default" raw="\"default\""
      local: Identifier[21,30] name="quotation"
    source: Literal[37,48] value="Confucius" raw="\"Confucius\""
```

## prints {"mode":"beautify"}: code

```
import { "default" as quotation } from "Confucius";
```

## prints {"mode":"minify"}: code

```
import{"default"as quotation}from"Confucius";
```

## prints {"mode":"copy"}: code

```
import {"default" as quotation} from "Confucius";

```
