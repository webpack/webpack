## tokenizes: tokens

```
import[0,6] name[7,11] name[12,16] string[17,29|18,28]="./foo.json" name[30,36] {[37,38] name[39,43] :[43,44] string[45,51|46,50]="json" }[52,53] ;[53,54] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body: ImportDeclaration[0,54]
    specifiers: ImportDefaultSpecifier[7,11]
      local: Identifier[7,11] name="json"
    source: Literal[17,29] value="./foo.json" raw="\"./foo.json\""
    attributes: ImportAttribute[39,51]
      key: Identifier[39,43] name="type"
      value: Literal[45,51] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
import json from "./foo.json" assert { type: "json" };
```

## prints {"mode":"minify"}: code

```
import json from"./foo.json"assert{type:"json"};
```

## prints {"mode":"copy"}: code

```
import json from "./foo.json" assert { type: "json" };

```
