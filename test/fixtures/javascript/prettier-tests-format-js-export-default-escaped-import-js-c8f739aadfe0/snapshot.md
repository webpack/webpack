## tokenizes: tokens

```
import[0,6] name[7,17]="async" name[18,22] string[23,30|24,29]="async" ;[30,31] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ImportDeclaration[0,31]
    specifiers: ImportDefaultSpecifier[7,17]
      local: Identifier[7,17] name="async"
    source: Literal[23,30] value="async" raw="\"async\""
```

## prints {"mode":"beautify"}: code

```
import async from "async";
```

## prints {"mode":"minify"}: code

```
import async from"async";
```

## prints {"mode":"copy"}: code

```
import asyn\u{63} from "async";

```
