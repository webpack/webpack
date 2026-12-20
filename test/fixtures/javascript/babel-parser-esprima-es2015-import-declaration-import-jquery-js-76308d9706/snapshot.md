## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,22|15,21]="jquery" end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ImportDeclaration[0,22]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="$"
    source: Literal[14,22] value="jquery" raw="\"jquery\""
```

## prints {"mode":"beautify"}: code

```
import $ from "jquery";
```

## prints {"mode":"minify"}: code

```
import $ from"jquery";
```

## prints {"mode":"copy"}: code

```
import $ from "jquery"

```
