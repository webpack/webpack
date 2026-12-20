## tokenizes: tokens

```
import[0,6] {[7,8] string[8,21|9,20]="學而時習之，不亦說乎？" name[22,24] name[25,34] }[34,35] name[36,40] string[41,52|42,51]="Confucius" ;[52,53] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body: ImportDeclaration[0,53]
    specifiers: ImportSpecifier[8,34]
      imported: Literal[8,21] value="學而時習之，不亦說乎？" raw="\"學而時習之，不亦說乎？\""
      local: Identifier[25,34] name="quotation"
    source: Literal[41,52] value="Confucius" raw="\"Confucius\""
```

## prints {"mode":"beautify"}: code

```
import { "學而時習之，不亦說乎？" as quotation } from "Confucius";
```

## prints {"mode":"minify"}: code

```
import{"學而時習之，不亦說乎？"as quotation}from"Confucius";
```

## prints {"mode":"copy"}: code

```
import {"學而時習之，不亦說乎？" as quotation} from "Confucius";

```
