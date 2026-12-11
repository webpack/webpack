## tokenizes: tokens

```
import[0,6] name[7,38] name[39,43] string[44,95|45,94]="../../../../utils/someCoolUtilWithARatherLongName" ;[95,96] end=97
```

## parses: tree

```
Program[0,97] sourceType="module"
  body: ImportDeclaration[0,96]
    specifiers: ImportDefaultSpecifier[7,38]
      local: Identifier[7,38] name="someCoolUtilWithARatherLongName"
    source: Literal[44,95] value="../../../../utils/someCoolUtilWithARatherLongName" raw="'../../../../utils/someCoolUtilWithARatherLongName'"
```

## prints {"mode":"beautify"}: code

```
import someCoolUtilWithARatherLongName from "../../../../utils/someCoolUtilWithARatherLongName";
```

## prints {"mode":"minify"}: code

```
import someCoolUtilWithARatherLongName from"../../../../utils/someCoolUtilWithARatherLongName";
```

## prints {"mode":"copy"}: code

```
import someCoolUtilWithARatherLongName from '../../../../utils/someCoolUtilWithARatherLongName';

```
