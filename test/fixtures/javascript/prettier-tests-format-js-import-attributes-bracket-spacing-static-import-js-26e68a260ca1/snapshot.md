## tokenizes: tokens

```
import[0,6] name[7,11] name[12,16] string[17,29|18,28]="./foo.json" with[30,34] {[35,36] name[37,41] :[41,42] string[43,49|44,48]="json" }[50,51] ;[51,52] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body: ImportDeclaration[0,52]
    specifiers: ImportDefaultSpecifier[7,11]
      local: Identifier[7,11] name="json"
    source: Literal[17,29] value="./foo.json" raw="\"./foo.json\""
    attributes: ImportAttribute[37,49]
      key: Identifier[37,41] name="type"
      value: Literal[43,49] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
import json from "./foo.json" with { type: "json" };
```

## prints {"mode":"minify"}: code

```
import json from"./foo.json"with{type:"json"};
```

## prints {"mode":"copy"}: code

```
import json from "./foo.json" with { type: "json" };

```
